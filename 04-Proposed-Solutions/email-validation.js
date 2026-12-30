# JavaScript Email Validator
 
## 1. Regular Expression
 
```js
/^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/
```
 
## 2. Explanation
 
| Part | Meaning |
|---|---|
| `/ /` | Marks the start and end of the regex |
| `^` | Start of the string |
| `[A-Za-z0-9_%+-]+` | One or more letters, digits, `_`, `%`, `+` or `-` |
| `(?:\.[A-Za-z0-9_%+-]+)*` | Optional dot-separated parts, so no leading, trailing or double dots before `@` |
| `@` | The literal `@` |
| `(?: ... \.)+` | One or more domain labels, each followed by a dot |
| `[A-Za-z0-9]` | A label starts with a letter or digit |
| `(?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?` | Optional rest of the label: hyphens allowed, but not at the end (63 characters maximum) |
| `[A-Za-z]{2,}` | Top-level domain of at least 2 letters |
| `$` | End of the string |
 
`(?: )` groups parts without capturing them.
 
## 3. Valid Examples
 
| Email | Expected | Reason |
|---|---|---|
| `john@example.com` | Valid | Standard format |
| `jane.doe@university.edu` | Valid | Dot before `@` |
| `user+news@mail.co.uk` | Valid | `+` and several domain labels |
| `first_last123@my-site.org` | Valid | Underscore, digits, hyphen |
| `a@b.io` | Valid | Short but well formed |
 
## 4. Invalid Examples
 
| Email | Expected | Reason |
|---|---|---|
| `plainaddress` | Invalid | No `@` |
| `@example.com` | Invalid | Nothing before `@` |
| `john@` | Invalid | No domain |
| `john..doe@example.com` | Invalid | Double dot |
| `.john@example.com` | Invalid | Leading dot |
| `john@example` | Invalid | No top-level domain |
| `john@-example.com` | Invalid | Label starts with a hyphen |
| `john doe@example.com` | Invalid | Space |
| `john@@example.com` | Invalid | Two `@` symbols |
 
## 5. JavaScript Test Code
 
```js
const emailRegex = /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
 
// [email, expected result]
const tests = [
  ["john@example.com", true],
  ["jane.doe@university.edu", true],
  ["user+news@mail.co.uk", true],
  ["first_last123@my-site.org", true],
  ["a@b.io", true],
  ["plainaddress", false],
  ["@example.com", false],
  ["john@", false],
  ["john..doe@example.com", false],
  [".john@example.com", false],
  ["john@example", false],
  ["john@-example.com", false],
  ["john doe@example.com", false],
  ["john@@example.com", false],
];
 
let passed = 0;
 
for (const [email, expected] of tests) {
  const actual = emailRegex.test(email);
  if (actual === expected) passed++;
  console.log(
    `${email.padEnd(28)} ${actual ? "Valid" : "Invalid"}` +
    ` (expected: ${expected ? "Valid" : "Invalid"}) ${actual === expected ? "PASS" : "FAIL"}`
  );
}
 
console.log(`\n${passed}/${tests.length} tests passed`);
```
 
Save the code as `email-validator.js` and run:
 
```bash
node email-validator.js
```
 
## 6. Test Results
 
```text
john@example.com             Valid (expected: Valid) PASS
jane.doe@university.edu      Valid (expected: Valid) PASS
user+news@mail.co.uk         Valid (expected: Valid) PASS
first_last123@my-site.org    Valid (expected: Valid) PASS
a@b.io                       Valid (expected: Valid) PASS
plainaddress                 Invalid (expected: Invalid) PASS
@example.com                 Invalid (expected: Invalid) PASS
john@                        Invalid (expected: Invalid) PASS
john..doe@example.com        Invalid (expected: Invalid) PASS
.john@example.com            Invalid (expected: Invalid) PASS
john@example                 Invalid (expected: Invalid) PASS
john@-example.com            Invalid (expected: Invalid) PASS
john doe@example.com         Invalid (expected: Invalid) PASS
john@@example.com            Invalid (expected: Invalid) PASS
 
14/14 tests passed
```
 
## 7. Limitations
 
- It rejects some legal addresses, such as `o'brien@example.com`, quoted names (`"john doe"@example.com`) and IP domains (`john@[192.168.1.1]`).
- It does not accept non-English characters, such as `josé@example.com`.
- It does not enforce the length limits of 64 characters before `@` or about 254 in total.
 
## Why a Regex Cannot Prove an Email Is Real
 
A regex only checks the **shape of the text**. It does not contact the mail server, so it cannot know whether the domain or mailbox exists. `nobody123@nothing-here.com` passes even if no one can receive mail there.
 
It also cannot tell who controls an address. To check that, send a confirmation link or code and have the user respond. This proves access to the inbox, but not the person's real identity.
 
