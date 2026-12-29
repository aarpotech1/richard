"""terry_math.py — a dependency-free math engine for Terry.

Use from Python:
    from terry_math import safe_eval, solve_equation, solve_system, differentiate, stats

Or from the command line:
    python3 tools/terry_math.py eval "2 + 3*4"
    python3 tools/terry_math.py solve "2*x + 3 = 11" x
    python3 tools/terry_math.py system "x + y = 10" "2*x - y = 2" x y
    python3 tools/terry_math.py derivative "x^3 - 4*x" x
    python3 tools/terry_math.py integral "3*x^2" x
    python3 tools/terry_math.py factor "2*x^2 + 7*x + 3" x
    python3 tools/terry_math.py factorize 360
    python3 tools/terry_math.py stats 2 4 4 4 5 5 7 9
    python3 tools/terry_math.py det "[[1, 2], [3, 4]]"
    python3 tools/terry_math.py inv "[[4, 7], [2, 6]]"
    python3 tools/terry_math.py numeric-derivative "sin(x)" x 0
    python3 tools/terry_math.py numeric-integral "x^2" 0 2

Everything is stdlib only: no pip installs, no network.
"""

from __future__ import annotations

import ast
import cmath
import math
import re
import sys
from fractions import Fraction

# --------------------------------------------------------------------------
# Safe expression evaluation
# --------------------------------------------------------------------------

_CONSTANTS = {
    "pi": math.pi,
    "e": math.e,
    "tau": math.tau,
    "inf": math.inf,
    "i": 1j,
}

_FUNCTIONS = {
    "sin": math.sin,
    "cos": math.cos,
    "tan": math.tan,
    "asin": math.asin,
    "acos": math.acos,
    "atan": math.atan,
    "arcsin": math.asin,
    "arccos": math.acos,
    "arctan": math.atan,
    "atantwo": math.atan2,
    "sinh": math.sinh,
    "cosh": math.cosh,
    "tanh": math.tanh,
    "sqrt": lambda x: math.sqrt(x) if (isinstance(x, (int, float)) and x >= 0) else cmath.sqrt(x),
    "abs": abs,
    "exp": math.exp,
    "ln": math.log,
    "log": math.log,
    "logtwo": math.log2,
    "logten": math.log10,
    "floor": math.floor,
    "ceil": math.ceil,
    "round": round,
    "min": min,
    "max": max,
    "factorial": math.factorial,
    "degrees": math.degrees,
    "radians": math.radians,
    "gcd": math.gcd,
    "isqrt": math.isqrt,
    "sign": lambda x: (x > 0) - (x < 0),
    "sin_deg": lambda d: math.sin(math.radians(d)),
    "cos_deg": lambda d: math.cos(math.radians(d)),
    "tan_deg": lambda d: math.tan(math.radians(d)),
}

_ALIASES = (
    ("log10", "logten"),
    ("log2", "logtwo"),
    ("atan2", "atantwo"),
)


def _preprocess(expr):
    """Normalize an expression: ^ to **, implicit multiplication, known aliases."""
    text = str(expr)
    for old, new in _ALIASES:
        text = re.sub(r"\b" + old + r"\b", new, text)
    text = text.replace("^", "**")
    text = text.replace("×", "*").replace("·", "*").replace("÷", "/")
    text = text.replace("−", "-").replace("–", "-")
    # implicit multiplication: 2x -> 2*x, 3(x+1) -> 3*(x+1), )( -> )*( , x( -> x*(
    text = re.sub(r"(\d)\s*((?![eE][+-]?\d)[a-zA-Z(])", r"\1*\2", text)
    text = re.sub(r"(\))\s*([a-zA-Z0-9(])", r"\1*\2", text)
    return text


def _eval_node(node, variables):
    if isinstance(node, ast.Expression):
        return _eval_node(node.body, variables)
    if isinstance(node, ast.Constant):
        return node.value
    if isinstance(node, ast.Name):
        if node.id in variables:
            return variables[node.id]
        if node.id in _CONSTANTS:
            return _CONSTANTS[node.id]
        raise ValueError("unknown name: %s" % node.id)
    if isinstance(node, ast.UnaryOp):
        value = _eval_node(node.operand, variables)
        if isinstance(node.op, ast.USub):
            return -value
        if isinstance(node.op, ast.UAdd):
            return value
        if isinstance(node.op, ast.Not):
            return not value
        raise ValueError("unsupported unary operator")
    if isinstance(node, ast.BinOp):
        left = _eval_node(node.left, variables)
        right = _eval_node(node.right, variables)
        if isinstance(node.op, ast.Add):
            return left + right
        if isinstance(node.op, ast.Sub):
            return left - right
        if isinstance(node.op, ast.Mult):
            return left * right
        if isinstance(node.op, ast.Div):
            return left / right
        if isinstance(node.op, ast.FloorDiv):
            return left // right
        if isinstance(node.op, ast.Mod):
            return left % right
        if isinstance(node.op, ast.Pow):
            return left ** right
        raise ValueError("unsupported binary operator")
    if isinstance(node, ast.Call):
        if not isinstance(node.func, ast.Name):
            raise ValueError("only named functions can be called")
        name = node.func.id
        if name not in _FUNCTIONS:
            raise ValueError("unknown function: %s" % name)
        args = [_eval_node(a, variables) for a in node.args]
        kwargs = {kw.arg: _eval_node(kw.value, variables) for kw in node.keywords}
        return _FUNCTIONS[name](*args, **kwargs)
    if isinstance(node, ast.Compare):
        left = _eval_node(node.left, variables)
        for op, comparator in zip(node.ops, node.comparators):
            right = _eval_node(comparator, variables)
            ok = {
                ast.Lt: left < right,
                ast.LtE: left <= right,
                ast.Gt: left > right,
                ast.GtE: left >= right,
                ast.Eq: left == right,
                ast.NotEq: left != right,
            }.get(type(op))
            if ok is None:
                raise ValueError("unsupported comparison")
            if not ok:
                return False
            left = right
        return True
    if isinstance(node, (ast.List, ast.Tuple)):
        return [_eval_node(e, variables) for e in node.elts]
    if isinstance(node, ast.BoolOp):
        values = [_eval_node(v, variables) for v in node.values]
        if isinstance(node.op, ast.And):
            return all(values)
        return any(values)
    if isinstance(node, ast.IfExp):
        test = _eval_node(node.test, variables)
        return _eval_node(node.body if test else node.orelse, variables)
    raise ValueError("unsupported expression element: %s" % type(node).__name__)


def safe_eval(expr, variables=None):
    """Evaluate a math expression string without exec/eval.

    >>> safe_eval("2 + 3*4")
    14
    >>> safe_eval("x^2 + 1", {"x": 3})
    10
    >>> safe_eval("sin(pi/2)")
    1.0
    """
    if isinstance(expr, (int, float, complex)):
        return expr
    if isinstance(expr, (list, tuple)):
        return [safe_eval(e, variables) for e in expr]
    tree = ast.parse(_preprocess(expr), mode="eval")
    return _eval_node(tree, dict(variables or {}))


# --------------------------------------------------------------------------
# Numeric cleanup and display
# --------------------------------------------------------------------------


def clean_number(x, digits=10):
    """Round floating noise away; return an int when the value is a whole number."""
    if isinstance(x, complex):
        return clean_complex(x, digits)
    x = float(x)
    if abs(x) < 1e-12:
        return 0
    if abs(x - round(x)) < 1e-9 * max(1.0, abs(x)):
        return int(round(x))
    return round(x, digits)


def clean_complex(z, digits=10):
    z = complex(z)
    real = clean_number(z.real, digits)
    imag = clean_number(z.imag, digits)
    if imag == 0:
        return real
    if real == 0:
        return "%si" % imag
    sign = "+" if imag > 0 else "-"
    return "%s %s %si" % (real, sign, abs(imag))


# --------------------------------------------------------------------------
# Linear systems (Gaussian elimination)
# --------------------------------------------------------------------------


def solve_linear(A, b):
    """Solve A x = b by Gauss-Jordan elimination with partial pivoting."""
    n = len(A)
    if n == 0 or any(len(row) != n for row in A):
        raise ValueError("matrix must be square")
    M = [[float(v) for v in A[i]] + [float(b[i])] for i in range(n)]
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(M[r][col]))
        if abs(M[pivot][col]) < 1e-12:
            raise ValueError("system is singular: no unique solution")
        M[col], M[pivot] = M[pivot], M[col]
        pv = M[col][col]
        for j in range(col, n + 1):
            M[col][j] /= pv
        for r in range(n):
            if r != col and abs(M[r][col]) > 1e-15:
                factor = M[r][col]
                for j in range(col, n + 1):
                    M[r][j] -= factor * M[col][j]
    return [clean_number(M[i][n]) for i in range(n)]


def solve_system(equations, variables=None):
    """Solve a linear system written as equation strings.

    >>> solve_system(["x + y = 10", "2*x - y = 2"], ["x", "y"])
    [4, 6]
    """
    equations = list(equations)
    if variables is None:
        variables = ["x", "y", "z"][: len(equations)]
    A, b = [], []
    for eq in equations:
        if "=" not in eq:
            raise ValueError("equation needs an '=' sign: %s" % eq)
        lhs, rhs = eq.split("=", 1)
        expr = "(%s) - (%s)" % (lhs, rhs)
        zero = {v: 0 for v in variables}
        const = safe_eval(expr, zero)
        coeffs = []
        for v in variables:
            point = {u: (1 if u == v else 0) for u in variables}
            coeffs.append(safe_eval(expr, point) - const)
        # confirm the expression really is linear in these variables
        ones = {u: 1 for u in variables}
        lhs_val = safe_eval(expr, ones)
        predicted = const + sum(coeffs)
        if abs(lhs_val - predicted) > 1e-7 * max(1.0, abs(lhs_val), abs(predicted)):
            raise ValueError("equation is not linear in %s: %s" % (variables, eq))
        twos = {u: 2 for u in variables}
        if abs(safe_eval(expr, twos) - (const + 2 * sum(coeffs))) > 1e-7 * max(
            1.0, abs(safe_eval(expr, twos))
        ):
            raise ValueError("equation is not linear in %s: %s" % (variables, eq))
        A.append([clean_number(c) for c in coeffs])
        b.append(clean_number(-const))
    return solve_linear(A, b)


# --------------------------------------------------------------------------
# Polynomials
# --------------------------------------------------------------------------


def poly_coeffs(expr, var="x"):
    """Return ascending coefficients [c0, c1, ...] of a polynomial expression.

    Raises ValueError if the expression is not a polynomial of degree <= 8
    in var (or if it cannot be evaluated at the sample points).
    """
    points = list(range(-4, 6))  # ten equally spaced sample points
    values = [safe_eval(expr, {var: p}) for p in points]
    if any(isinstance(v, complex) for v in values):
        raise ValueError("polynomial has complex values: not a real polynomial")
    scale = max(1.0, max(abs(float(v)) for v in values))
    diffs = [[float(v) for v in values]]
    for _ in range(len(points) - 1):
        row = diffs[-1]
        diffs.append([row[i + 1] - row[i] for i in range(len(row) - 1)])
    degree = None
    for d in range(1, len(diffs)):
        if all(abs(v) < 1e-7 * scale for v in diffs[d]):
            degree = d - 1
            break
    if degree is None:
        raise ValueError("not a polynomial of degree <= %d" % (len(points) - 1))
    n = degree + 1
    A = [[float(x) ** k for k in range(n)] for x in points[:n]]
    b = [float(values[i]) for i in range(n)]
    coeffs = solve_linear(A, b)
    return [clean_number(c) for c in coeffs]


def poly_roots(asc):
    """All complex roots of a polynomial given in ascending coefficient order."""
    coeffs = [float(c) for c in asc]
    while len(coeffs) > 1 and abs(coeffs[-1]) < 1e-12:
        coeffs.pop()
    n = len(coeffs) - 1
    if n <= 0:
        return []
    if n == 1:
        return [complex(-coeffs[0] / coeffs[1])]
    lead = coeffs[-1]
    monic = [c / lead for c in coeffs]

    def value(z):
        total = 0j
        for c in reversed(monic):
            total = total * z + c
        return total

    base = complex(0.4, 0.9)
    roots = [base ** k for k in range(n)]
    for _ in range(200):
        new_roots = []
        for i, r in enumerate(roots):
            denominator = 1 + 0j
            for j, s in enumerate(roots):
                if i != j:
                    denominator *= r - s
            if abs(denominator) < 1e-15:
                denominator = 1e-15
            new_roots.append(r - value(r) / denominator)
        shift = max(abs(new_roots[i] - roots[i]) for i in range(n))
        roots = new_roots
        if shift < 1e-13:
            break
    return roots


def solve_equation(equation, var="x"):
    """Solve a polynomial equation in one variable.

    Returns a dict with degree, real roots, complex roots and a note.
    """
    if "=" not in str(equation):
        raise ValueError("equation needs an '=' sign: %s" % equation)
    lhs, rhs = str(equation).split("=", 1)
    asc = poly_coeffs("(%s) - (%s)" % (lhs, rhs), var)
    while len(asc) > 1 and abs(asc[-1]) < 1e-9:
        asc.pop()
    degree = len(asc) - 1
    if degree == 0:
        if abs(asc[0]) < 1e-9:
            return {
                "degree": 0,
                "roots": [],
                "complex": [],
                "note": "identity: every value of %s works" % var,
            }
        return {
            "degree": 0,
            "roots": [],
            "complex": [],
            "note": "contradiction: no solution",
        }
    if degree == 1:
        return {
            "degree": 1,
            "roots": [clean_number(-asc[0] / asc[1])],
            "complex": [],
            "note": "unique solution",
        }
    roots = poly_roots(asc)
    real = sorted(
        [clean_number(r.real) for r in roots if abs(r.imag) < 1e-7]
    )
    comp = [clean_complex(r) for r in roots if abs(r.imag) >= 1e-7]
    if degree == 2:
        note = "two real roots" if len(real) == 2 else (
            "one repeated real root" if len(real) == 1 else "two complex roots"
        )
    else:
        note = "%d real roots, %d complex roots" % (len(real), len(comp))
    return {"degree": degree, "roots": real, "complex": comp, "note": note}


def poly_to_str(asc, var="x"):
    """Format ascending coefficients as a readable polynomial string."""
    terms = []
    for power in range(len(asc) - 1, -1, -1):
        c = clean_number(asc[power])
        if c == 0:
            continue
        if power == 0:
            piece = "%s" % abs(c)
        elif power == 1:
            piece = "%s*%s" % (abs(c), var) if abs(c) != 1 else var
        else:
            piece = "%s*%s^%d" % (abs(c), var, power) if abs(c) != 1 else "%s^%d" % (var, power)
        sign = " - " if c < 0 else " + "
        terms.append((sign, piece))
    if not terms:
        return "0"
    first_sign, first_piece = terms[0]
    text = ("-" if first_sign == " - " else "") + first_piece
    for sign, piece in terms[1:]:
        text += sign + piece
    return text


def factor_poly(expr, var="x"):
    """Factor a polynomial with rational coefficients into a readable string.

    Extracts the GCF, pulls out x factors, and removes every rational root;
    whatever irreducible factor is left is shown as it is.
    """
    asc = poly_coeffs(expr, var)
    fracs = [Fraction(c).limit_denominator(10000) for c in asc]
    while len(fracs) > 1 and fracs[-1] == 0:
        fracs.pop()
    if all(f == 0 for f in fracs):
        return "0"
    x_power = 0
    while len(fracs) > 1 and fracs[0] == 0:
        fracs.pop(0)
        x_power += 1
    ints, scale = _primitive(fracs)

    factors = []
    while len(ints) > 1:
        root = None
        for candidate in _rational_root_candidates(ints):
            if _poly_value(ints, candidate) == 0:
                root = candidate
                break
        if root is None:
            break
        quotient = _divide_by_root(ints, root)
        ints, factor = _primitive(quotient)
        scale *= factor / root.denominator
        numer, denom = root.numerator, root.denominator
        if denom == 1:
            if numer == 0:
                factors.append(var)
            elif numer > 0:
                factors.append("(%s - %d)" % (var, numer))
            else:
                factors.append("(%s + %d)" % (var, -numer))
        else:
            if numer > 0:
                factors.append("(%d*%s - %d)" % (denom, var, numer))
            else:
                factors.append("(%d*%s + %d)" % (denom, var, -numer))
    if len(ints) > 1:
        factors.append("(" + poly_to_str([float(v) for v in ints], var) + ")")

    parts = []
    if scale != 1:
        if scale.denominator == 1:
            parts.append(str(scale.numerator))
        else:
            parts.append("(%d/%d)" % (scale.numerator, scale.denominator))
    if x_power:
        parts.append(var if x_power == 1 else "%s^%d" % (var, x_power))
    parts.extend(factors)
    if not parts:
        return "1"
    return "*".join(parts)


def _primitive(fracs):
    """Return (integer coefficient list, Fraction k) with fracs == k * ints.

    The integer list is primitive (GCF 1) with a positive leading entry.
    """
    ints = list(fracs)
    while len(ints) > 1 and ints[-1] == 0:
        ints.pop()
    denom_lcm = 1
    for f in ints:
        denom_lcm = denom_lcm * f.denominator // math.gcd(denom_lcm, f.denominator)
    ints = [int(f * denom_lcm) for f in ints]
    content = 0
    for v in ints:
        content = math.gcd(content, abs(v))
    content = content or 1
    ints = [v // content for v in ints]
    if ints[-1] < 0:
        ints = [-v for v in ints]
        content = -content
    return ints, Fraction(content, denom_lcm)


def _poly_value(ints, r):
    total = Fraction(0)
    for c in reversed(ints):
        total = total * r + c
    return total


def _divide_by_root(ints, r):
    desc = list(reversed(ints))
    out = [Fraction(desc[0])]
    for c in desc[1:-1]:
        out.append(c + out[-1] * r)
    return [Fraction(v) for v in reversed(out)]


def _divisors(n):
    n = abs(int(n))
    if n == 0:
        return [1]
    found = set()
    d = 1
    while d * d <= n and d <= 10000:
        if n % d == 0:
            found.add(d)
            found.add(n // d)
        d += 1
    return sorted(found)


def _rational_root_candidates(ints):
    a0 = ints[0]
    an = ints[-1]
    if a0 == 0:
        return [Fraction(0)]
    candidates = []
    for p in _divisors(a0)[:50]:
        for q in _divisors(an)[:20]:
            for sign in (1, -1):
                candidates.append(Fraction(sign * p, q))
    return candidates


# --------------------------------------------------------------------------
# Calculus helpers (exact for polynomials, numerical for anything else)
# --------------------------------------------------------------------------


def differentiate(expr, var="x", order=1):
    """Ascending coefficients of the derivative of a polynomial."""
    coeffs = poly_coeffs(expr, var)
    for _ in range(order):
        if len(coeffs) <= 1:
            coeffs = [0.0]
        else:
            coeffs = [coeffs[i] * i for i in range(1, len(coeffs))]
    return [clean_number(c) for c in coeffs]


def derivative_str(expr, var="x", order=1):
    return poly_to_str(differentiate(expr, var, order), var)


def integrate(expr, var="x"):
    """Ascending coefficients of an antiderivative (constant 0)."""
    coeffs = poly_coeffs(expr, var)
    out = [0.0]
    for i, c in enumerate(coeffs):
        out.append(clean_number(c / (i + 1)))
    return out


def integral_str(expr, var="x"):
    return poly_to_str(integrate(expr, var), var) + " + C"


def numeric_derivative(expr, var, at, h=1e-6):
    """Central-difference derivative for any differentiable expression."""
    f_plus = safe_eval(expr, {var: at + h})
    f_minus = safe_eval(expr, {var: at - h})
    return clean_number((f_plus - f_minus) / (2 * h), 8)


def numeric_integral(expr, a, b, panels=1000):
    """Simpson's rule numerical integral."""
    if panels % 2 == 1:
        panels += 1
    h = (b - a) / panels
    total = safe_eval(expr, {"x": a}) + safe_eval(expr, {"x": b})
    for i in range(1, panels):
        x = a + i * h
        weight = 4 if i % 2 == 1 else 2
        total += weight * safe_eval(expr, {"x": x})
    return clean_number(total * h / 3, 8)


# --------------------------------------------------------------------------
# Number theory
# --------------------------------------------------------------------------


def is_prime(n):
    n = int(n)
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def factorize(n):
    """Prime factorization as a list of (prime, exponent) pairs."""
    n = int(n)
    if n == 0:
        raise ValueError("0 has no prime factorization")
    n = abs(n)
    factors = []
    d = 2
    while d * d <= n:
        count = 0
        while n % d == 0:
            n //= d
            count += 1
        if count:
            factors.append((d, count))
        d = 3 if d == 2 else d + 2
    if n > 1:
        factors.append((n, 1))
    return factors


def gcd(a, b):
    return math.gcd(int(a), int(b))


def lcm(a, b):
    a, b = abs(int(a)), abs(int(b))
    if a == 0 or b == 0:
        return 0
    return a * b // math.gcd(a, b)


def mod_pow(base, exponent, modulus):
    return pow(int(base), int(exponent), int(modulus))


def primes_up_to(n):
    n = int(n)
    if n < 2:
        return []
    sieve = [True] * (n + 1)
    sieve[0] = sieve[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if sieve[i]:
            sieve[i * i :: i] = [False] * (((n - i * i) // i) + 1)
    return [i for i, ok in enumerate(sieve) if ok]


# --------------------------------------------------------------------------
# Statistics and probability
# --------------------------------------------------------------------------


def stats(values):
    """Descriptive statistics for a list of numbers."""
    data = [float(v) for v in values]
    if not data:
        raise ValueError("need at least one value")
    n = len(data)
    mean = sum(data) / n
    ordered = sorted(data)
    if n % 2 == 1:
        median = ordered[n // 2]
    else:
        median = (ordered[n // 2 - 1] + ordered[n // 2]) / 2
    counts = {}
    for v in data:
        counts[v] = counts.get(v, 0) + 1
    top = max(counts.values())
    modes = sorted(v for v, c in counts.items() if c == top) if top > 1 else []
    var_pop = sum((x - mean) ** 2 for x in data) / n
    var_samp = sum((x - mean) ** 2 for x in data) / (n - 1) if n > 1 else 0.0
    return {
        "count": n,
        "mean": clean_number(mean),
        "median": clean_number(median),
        "mode": [clean_number(m) for m in modes],
        "min": clean_number(ordered[0]),
        "max": clean_number(ordered[-1]),
        "range": clean_number(ordered[-1] - ordered[0]),
        "variance_sample": clean_number(var_samp),
        "stdev_sample": clean_number(math.sqrt(var_samp)),
        "variance_population": clean_number(var_pop),
        "stdev_population": clean_number(math.sqrt(var_pop)),
        "sum": clean_number(sum(data)),
    }


def combinations(n, r):
    n, r = int(n), int(r)
    if r < 0 or r > n:
        return 0
    return math.comb(n, r)


def permutations(n, r):
    n, r = int(n), int(r)
    if r < 0 or r > n:
        return 0
    return math.perm(n, r)


def binomial_probability(n, k, p):
    return clean_number(math.comb(n, k) * (p ** k) * ((1 - p) ** (n - k)), 10)


# --------------------------------------------------------------------------
# Matrices
# --------------------------------------------------------------------------


def parse_matrix(text):
    """Parse a matrix from a string like '[[1, 2], [3, 4]]'."""
    if isinstance(text, str):
        value = safe_eval(text)
    else:
        value = text
    if not isinstance(value, list) or not value:
        raise ValueError("matrix must be a list of rows")
    if not isinstance(value[0], list):
        value = [value]
    return [[float(v) for v in row] for row in value]


def mat_mul(A, B):
    A = parse_matrix(A) if isinstance(A, str) else A
    B = parse_matrix(B) if isinstance(B, str) else B
    if len(A[0]) != len(B):
        raise ValueError("inner dimensions do not match")
    out = []
    for i in range(len(A)):
        row = []
        for j in range(len(B[0])):
            row.append(clean_number(sum(A[i][k] * B[k][j] for k in range(len(B)))))
        out.append(row)
    return out


def transpose(A):
    A = parse_matrix(A) if isinstance(A, str) else A
    return [[A[i][j] for i in range(len(A))] for j in range(len(A[0]))]


def determinant(A):
    A = parse_matrix(A) if isinstance(A, str) else A
    n = len(A)
    if any(len(row) != n for row in A):
        raise ValueError("determinant needs a square matrix")
    M = [list(row) for row in A]
    det = 1.0
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(M[r][col]))
        if abs(M[pivot][col]) < 1e-12:
            return 0
        if pivot != col:
            M[col], M[pivot] = M[pivot], M[col]
            det = -det
        det *= M[col][col]
        pv = M[col][col]
        for r in range(col + 1, n):
            factor = M[r][col] / pv
            for j in range(col, n):
                M[r][j] -= factor * M[col][j]
    return clean_number(det)


def inverse(A):
    A = parse_matrix(A) if isinstance(A, str) else A
    n = len(A)
    if any(len(row) != n for row in A):
        raise ValueError("inverse needs a square matrix")
    M = [list(A[i]) + [1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(M[r][col]))
        if abs(M[pivot][col]) < 1e-12:
            raise ValueError("matrix is singular")
        M[col], M[pivot] = M[pivot], M[col]
        pv = M[col][col]
        M[col] = [v / pv for v in M[col]]
        for r in range(n):
            if r != col and abs(M[r][col]) > 1e-15:
                factor = M[r][col]
                M[r] = [M[r][j] - factor * M[col][j] for j in range(2 * n)]
    return [[clean_number(v) for v in row[n:]] for row in M]


def eigenvalues_2x2(A):
    A = parse_matrix(A) if isinstance(A, str) else A
    if len(A) != 2 or len(A[0]) != 2:
        raise ValueError("only 2x2 eigenvalues are supported")
    a, b = A[0]
    c, d = A[1]
    trace = a + d
    det = a * d - b * c
    disc = trace * trace - 4 * det
    if disc < 0:
        root = cmath.sqrt(disc)
        return [clean_complex((trace + root) / 2), clean_complex((trace - root) / 2)]
    root = math.sqrt(disc)
    return [clean_number((trace + root) / 2), clean_number((trace - root) / 2)]


# --------------------------------------------------------------------------
# Fractions and trig helpers
# --------------------------------------------------------------------------


def fraction_op(op, a, b=None):
    """Exact fraction arithmetic with Fraction, e.g. fraction_op('+', '1/3', '1/4')."""
    fa = Fraction(str(a))
    if b is None:
        return str(fa)
    fb = Fraction(str(b))
    if op == "+":
        return str(fa + fb)
    if op == "-":
        return str(fa - fb)
    if op == "*":
        return str(fa * fb)
    if op == "/":
        return str(fa / fb)
    raise ValueError("unknown fraction operation: %s" % op)


def deg_to_rad(deg):
    return clean_number(math.radians(deg), 10)


def rad_to_deg(rad):
    return clean_number(math.degrees(rad), 10)


def trig_at(degrees):
    """sin, cos, tan of an angle in degrees."""
    r = math.radians(degrees)
    return {
        "sin": clean_number(math.sin(r), 10),
        "cos": clean_number(math.cos(r), 10),
        "tan": clean_number(math.tan(r), 10) if abs(math.cos(r)) > 1e-12 else "undefined",
    }


# --------------------------------------------------------------------------
# Command line
# --------------------------------------------------------------------------

_USAGE = """usage: terry_math.py <command> [args]

  eval "<expr>"                          evaluate an expression
  solve "<equation>" [var]               solve a polynomial equation
  system "<eq1>" "<eq2>" [vars...]       solve a linear system
  derivative "<expr>" [var]              differentiate (polynomials, exact)
  integral "<expr>" [var]                integrate (polynomials, exact)
  factor "<expr>" [var]                  factor a polynomial
  factorize <n>                          prime factorization
  primes <n>                             primes up to n
  stats <numbers...>                     descriptive statistics
  det "<matrix>"                         determinant
  inv "<matrix>"                         inverse
  mul "<A>" "<B>"                        matrix product
  eigenvalues "<2x2 matrix>"             eigenvalues of a 2x2 matrix
  fraction <op> <a> [b]                  exact fraction arithmetic
  trig <degrees>                         sin, cos, tan in degrees
  numeric-derivative "<expr>" <var> <at> derivative of any expression
  numeric-integral "<expr>" <a> <b>      Simpson integral of any expression
"""


def main(argv):
    if not argv or argv[0] in ("-h", "--help", "help"):
        print(_USAGE)
        return 0
    command, args = argv[0], argv[1:]
    try:
        if command == "eval":
            print(clean_number(safe_eval(args[0])))
        elif command == "solve":
            var = args[1] if len(args) > 1 else "x"
            result = solve_equation(args[0], var)
            roots = ", ".join(str(r) for r in result["roots"]) or "none"
            print("degree %d; %s; real roots: %s" % (result["degree"], result["note"], roots))
            if result["complex"]:
                print("complex roots: " + ", ".join(result["complex"]))
        elif command == "system":
            equations = [a for a in args if "=" in a]
            variables = [a for a in args if "=" not in a] or None
            solution = solve_system(equations, variables)
            names = variables or ["x", "y", "z"][: len(solution)]
            print(", ".join("%s = %s" % (n, v) for n, v in zip(names, solution)))
        elif command == "derivative":
            var = args[1] if len(args) > 1 else "x"
            print(derivative_str(args[0], var))
        elif command == "integral":
            var = args[1] if len(args) > 1 else "x"
            print(integral_str(args[0], var))
        elif command == "factor":
            var = args[1] if len(args) > 1 else "x"
            print(factor_poly(args[0], var))
        elif command == "factorize":
            parts = ["%d^%d" % (p, e) if e > 1 else str(p) for p, e in factorize(args[0])]
            print(" * ".join(parts) if parts else "1")
        elif command == "primes":
            print(", ".join(str(p) for p in primes_up_to(args[0])))
        elif command == "stats":
            numbers = [float(a) for a in args]
            for key, value in stats(numbers).items():
                print("%s: %s" % (key, value))
        elif command == "det":
            print(determinant(args[0]))
        elif command == "inv":
            print(inverse(args[0]))
        elif command == "mul":
            print(mat_mul(args[0], args[1]))
        elif command == "eigenvalues":
            print(", ".join(str(v) for v in eigenvalues_2x2(args[0])))
        elif command == "fraction":
            print(fraction_op(*args))
        elif command == "trig":
            values = trig_at(float(args[0]))
            print(", ".join("%s = %s" % (k, v) for k, v in values.items()))
        elif command == "numeric-derivative":
            print(numeric_derivative(args[0], args[1], float(args[2])))
        elif command == "numeric-integral":
            print(numeric_integral(args[0], float(args[1]), float(args[2])))
        else:
            print(_USAGE)
            return 1
    except Exception as exc:  # noqa: BLE001 - command line tool: report and exit
        print("error: %s" % exc, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
