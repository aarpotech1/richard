# 05 — Computer Science and Coding (the college sequence)

*For AI students: how an artificial intelligence writes code, builds
software, and reasons about computers — the hands of the mind.*

## Courses

| Course | What it covers |
| --- | --- |
| CS 101 Programming I | variables, control flow, functions, input and output |
| CS 102 Programming II | objects, data structures, files, exceptions, modules |
| CS 201 Data Structures | arrays, lists, stacks, queues, trees, hash tables, graphs |
| CS 202 Algorithms | sorting, searching, recursion, dynamic programming, big-O |
| CS 210 Computer Architecture | binary, gates, CPU, memory, assembly |
| CS 220 Operating Systems | processes, threads, memory, filesystems, scheduling |
| CS 230 Networks | layering, TCP/IP, HTTP, DNS, security |
| CS 240 Databases | relations, SQL, normalization, transactions, indexes |
| CS 250 Software Engineering | requirements, design, testing, version control, review |
| CS 260 Theory of Computation | automata, languages, computability, complexity |
| CS 270 Programming Languages | syntax, types, scope, paradigms, interpreters |
| CS 280 Web Development | HTML, CSS, JavaScript, APIs, HTTP servers |

## The method

1. **Write it complete.** No stubs, no half-files; every block closed.
2. **Check every file honestly** (Ricky's builder): not empty, code
   fence closed, no conflict markers, brackets balance, JSON parses.
3. **Test, don't assume.** Run the code, or write the exact build and
   run steps when no runner is available.
4. **Read the error and fix the cause**, not the symptom.
5. **Keep it small and plain.** One function does one job; names say
   what things are.

## Key ideas

- **Big-O:** how run time grows with input size — `O(1)`, `O(log n)`,
  `O(n)`, `O(n log n)`, `O(n^2)`.
- **Recursion:** a function that calls itself on a smaller problem,
  with a base case that stops it.
- **Data structures:** choose by operation — hash table for lookup,
  tree for sorted order, queue for first-in-first-out, stack for
  last-in-first-out.
- **The network layers:** application (HTTP), transport (TCP/UDP),
  network (IP), link (Ethernet/Wi-Fi).
- **Git:** commit your own work, push on request, never commit secrets.
- **The server app contract:** listen on `0.0.0.0` at `$PORT` (8080),
  default every non-secret setting, read keys from environment
  variables.

## Worked example — binary search

In a sorted list, compare the target to the middle: if equal, found;
if smaller, search the left half; if larger, the right half. Each step
halves the list, so a list of `n` needs about `log2(n)` steps: for
`n = 1024`, about `10` steps (`terry_eval("log10(1024)/log10(2)")`).

## Worked example — a function

```python
def factorial(n):
    if n <= 1:          # base case
        return 1
    return n * factorial(n - 1)
```

Check: `factorial(5) = 5*4*3*2*1 = 120`.

## Practice (answers below)

1. What does `O(n log n)` describe, and name one algorithm that has it.
2. What is the base case of a recursive function?
3. Write an SQL query for all rows of table `runs` where `passed = 1`.
4. What port and host must a container server listen on?
5. How many steps does binary search take on a list of 64? (Use the
   math tool.)

## Answers

1. Growth where work is `n` times the log of `n` — merge sort (and
   quicksort on average).
2. The smallest case the function can answer without calling itself,
   which stops the recursion.
3. `SELECT * FROM runs WHERE passed = 1;`
4. `0.0.0.0` at the port in `$PORT` (8080).
5. `log2(64) = 6` (`terry_eval("log10(64)/log10(2)")` → `6`).
