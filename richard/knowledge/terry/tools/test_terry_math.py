"""Self-tests for terry_math.py. Run: python3 tools/test_terry_math.py"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import terry_math as tm  # noqa: E402

FAILURES = []


def check(name, actual, expected, tol=1e-6):
    if isinstance(expected, (int, float)) and isinstance(actual, (int, float)):
        ok = abs(actual - expected) <= tol
    else:
        ok = actual == expected
    if not ok:
        FAILURES.append("%s: expected %r, got %r" % (name, expected, actual))


# ---- evaluation ----
check("arithmetic", tm.safe_eval("2 + 3*4"), 14)
check("exponent", tm.safe_eval("2^5"), 32)
check("variable", tm.safe_eval("x^2 + 1", {"x": 3}), 10)
check("implicit multiplication", tm.safe_eval("2x + 1", {"x": 2}), 5)
check("functions", round(tm.safe_eval("sin(pi/2)"), 10), 1.0)
check("log10 alias", tm.safe_eval("log10(100)"), 2.0)
check("sqrt", tm.safe_eval("sqrt(16)"), 4.0)
check("comparison", tm.safe_eval("3 < 5"), True)
check("clean whole", tm.clean_number(2.999999999999), 3)

# ---- linear systems ----
check("gauss", tm.solve_linear([[2, 1], [3, 4]], [5, 15]), [1, 3])
check("system", tm.solve_system(["x + y = 10", "2*x - y = 2"], ["x", "y"]), [4, 6])
check(
    "three by three",
    tm.solve_system(["x + y + z = 6", "x - y = 0", "z = 2"], ["x", "y", "z"]),
    [2, 2, 2],
)

# ---- equations ----
check("linear equation", tm.solve_equation("2*x + 3 = 11")["roots"], [4])
check("quadratic roots", tm.solve_equation("x^2 - 5*x + 6 = 0")["roots"], [2, 3])
check("identity", tm.solve_equation("2*x + 3 = 2*x + 3")["degree"], 0)
check("contradiction", tm.solve_equation("2*x + 3 = 2*x + 7")["roots"], [])
check("complex roots", len(tm.solve_equation("x^2 + 1 = 0")["complex"]), 2)
check("cubic", tm.solve_equation("x^3 - 6*x^2 + 11*x - 6 = 0")["roots"], [1, 2, 3])

# ---- polynomials ----
check("coeffs", tm.poly_coeffs("x^3 - 4*x", "x"), [0, -4, 0, 1])
check("derivative", tm.derivative_str("x^3 - 4*x", "x"), "3*x^2 - 4")
check("second derivative", tm.derivative_str("x^3 - 4*x", "x", 2), "6*x")
check("integral", tm.integral_str("3*x^2", "x"), "x^3 + C")
check("factor quadratic", tm.factor_poly("x^2 - 5*x + 6", "x"), "(x - 2)*(x - 3)")
check("factor cube", tm.factor_poly("x^3 - 8", "x"), "(x - 2)*(x^2 + 2*x + 4)")
check("factor with leading", tm.factor_poly("2*x^2 + 7*x + 3", "x"), "(2*x + 1)*(x + 3)")
check("factor gcf", tm.factor_poly("2*x^3 - 8*x", "x"), "2*x*(x - 2)*(x + 2)")

# ---- number theory ----
check("factorize 360", tm.factorize(360), [(2, 3), (3, 2), (5, 1)])
check("is_prime", tm.is_prime(97), True)
check("is_prime 1", tm.is_prime(1), False)
check("primes to 20", tm.primes_up_to(20), [2, 3, 5, 7, 11, 13, 17, 19])
check("gcd", tm.gcd(84, 36), 12)
check("lcm", tm.lcm(4, 6), 12)
check("mod pow", tm.mod_pow(2, 10, 1000), 24)
check("combinations", tm.combinations(10, 3), 120)
check("permutations", tm.permutations(8, 3), 336)

# ---- statistics and probability ----
s = tm.stats([2, 5, 8, 11, 14])
check("mean", s["mean"], 8)
check("median", s["median"], 8)
check("sample stdev", s["stdev_sample"], 4.7434164903, 1e-6)
check("range", s["range"], 12)
check("binomial probability", tm.binomial_probability(10, 6, 0.5), 0.205078125, 1e-9)

# ---- matrices ----
check("determinant", tm.determinant([[1, 2], [3, 4]]), -2)
check("det 3x3", tm.determinant([[1, 2, 3], [0, 1, 4], [5, 6, 0]]), 1)
check("inverse", tm.inverse([[4, 7], [2, 6]]), [[0.6, -0.7], [-0.2, 0.4]])
check("matrix product", tm.mat_mul([[2, 1], [3, 4]], [[1, 0], [2, 5]]), [[4, 5], [11, 20]])
check("eigenvalues", tm.eigenvalues_2x2([[2, 0], [1, 3]]), [3, 2])

# ---- fractions and trig ----
check("fraction add", tm.fraction_op("+", "1/3", "1/4"), "7/12")
check("fraction divide", tm.fraction_op("/", "2/3", "4/5"), "5/6")
check("trig 30", tm.trig_at(30)["sin"], 0.5)
check("radians", tm.deg_to_rad(180), tm.clean_number(3.141592653589793))
check("tan 45", tm.trig_at(45)["tan"], 1.0)

# ---- numerical calculus ----
check("numeric derivative", tm.numeric_derivative("sin(x)", "x", 0), 1.0, 1e-5)
check("numeric derivative poly", tm.numeric_derivative("x^3 - 4*x", "x", 2), 8.0, 1e-5)
check("numeric integral", tm.numeric_integral("x^2", 0, 2), 2.6666666667, 1e-6)
check("numeric integral sin", tm.numeric_integral("sin(x)", 0, 3.141592653589793), 2.0, 1e-5)

if FAILURES:
    print("FAILED %d checks:" % len(FAILURES))
    for line in FAILURES:
        print("  - " + line)
    sys.exit(1)

print("all checks passed")
