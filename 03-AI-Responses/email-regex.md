
# Merge Sort – AI Responses

## 1. ChatGPT
# JavaScript Regular Expression – Email Validation

## 1. Complete Regular Expression

We can use the following JavaScript regular expression to validate basic email address formats:

```javascript
const emailRegex = /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
```

It checks whether an email follows this basic structure:

```text
username@domain.extension
```

For example: `student123@gmail.com`.

## 2. Detailed Explanation of Each Part

| Expression | Explanation |
|---|---|
| `^` | Ensures validation starts at the beginning of the string. |
| `[A-Za-z0-9_%+-]+` | Allows letters, numbers, underscores, percent signs, plus signs and hyphens in the username. |
| `(?:\.[A-Za-z0-9_%+-]+)*` | Allows additional username sections separated by dots, without allowing consecutive or trailing dots. |
| `@` | Requires the `@` symbol between the username and domain. |
| `(?: ... )+` | Requires one or more domain labels followed by a dot. |
| `[A-Za-z0-9]` | Requires a domain label to start with a letter or number. |
| `[A-Za-z0-9-]*` | Allows letters, numbers and hyphens inside a domain label. |
| `?` | Makes the preceding group optional. |
| `\.` | Matches a literal dot. |
| `[A-Za-z]{2,}` | Requires the final extension to contain at least two letters. |
| `$` | Ensures validation ends at the end of the string. |

### Important regular expression symbols

- `+` means one or more characters.
- `*` means zero or more characters.
- `?` means an optional element.
- `[]` defines a set of allowed characters.
- `(?:...)` groups parts of the expression without capturing them.
- `\.` represents an actual dot (`.`).

In simple terms, the expression checks that an email has a username, an `@` symbol, a properly structured domain and an extension containing at least two letters.

## 3. Valid Email Examples

These email addresses should pass our regular expression.

| Email address | Expected result |
|---|---|
| `student@gmail.com` | Valid |
| `firas.darwish@university.edu` | Valid |
| `adam_22@mail.co.uk` | Valid |
| `ali+project@dev-example.org` | Valid |
| `student99@sub.domain.net` | Valid |
| `user123@example.io` | Valid |

## 4. Invalid Email Examples

These email addresses should fail our regular expression.

| Email address | Why is it invalid? |
|---|---|
| `studentgmail.com` | Missing `@` symbol. |
| `@gmail.com` | Missing username. |
| `student@` | Missing domain and extension. |
| `student@gmail` | Missing domain extension. |
| `student..name@gmail.com` | Contains consecutive dots in the username. |
| `student@gmail..com` | Contains an empty domain section. |
| `student@-gmail.com` | Domain label starts with a hyphen. |
| `student@gmail.c` | Extension contains only one letter. |
| `student name@gmail.com` | Contains a space. |

## 5. JavaScript Code to Test All Examples

The following code tests every valid and invalid example using the regular expression.

```javascript
// Regular expression for basic email validation
const emailRegex = /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

// Valid email examples
const validEmails = [
    "student@gmail.com",
    "firas.darwish@university.edu",
    "adam_22@mail.co.uk",
    "ali+project@dev-example.org",
    "student99@sub.domain.net",
    "user123@example.io"
];

// Invalid email examples
const invalidEmails = [
    "studentgmail.com",
    "@gmail.com",
    "student@",
    "student@gmail",
    "student..name@gmail.com",
    "student@gmail..com",
    "student@-gmail.com",
    "student@gmail.c",
    "student name@gmail.com"
];

// Test valid emails
console.log("VALID EMAIL TESTS:");

validEmails.forEach(email => {
    const result = emailRegex.test(email);

    console.log(
        email + " : " + (result ? "Valid" : "Invalid")
    );
});

// Test invalid emails
console.log("\nINVALID EMAIL TESTS:");

invalidEmails.forEach(email => {
    const result = emailRegex.test(email);

    console.log(
        email + " : " + (result ? "Valid" : "Invalid")
    );
});
```

### How does the JavaScript code work?

**1. Creating the regular expression**

```javascript
const emailRegex = /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
```

We store our regular expression in a constant called `emailRegex`.

**2. Creating the arrays**

```javascript
const validEmails = [
    "student@gmail.com",
    "adam_22@mail.co.uk"
];
```

We store the email addresses we expect to be valid in an array. We do the same for invalid email addresses.

**3. Using the `.test()` method**

```javascript
const result = emailRegex.test(email);
```

The `.test()` method checks whether an email matches the regular expression. It returns:

- `true` if the email matches.
- `false` if the email does not match.

**4. Using `forEach()`**

```javascript
validEmails.forEach(email => {
    // Test each email
});
```

The `forEach()` method goes through every element in the array and executes the specified code.

**5. Displaying the result**

```javascript
console.log(email + " : " + (result ? "Valid" : "Invalid"));
```

This uses a ternary operator:

- If `result` is `true`, display `Valid`.
- Otherwise, display `Invalid`.

## 6. Expected Results

When we execute the JavaScript code, the console should display:

```text
VALID EMAIL TESTS:

student@gmail.com : Valid
firas.darwish@university.edu : Valid
adam_22@mail.co.uk : Valid
ali+project@dev-example.org : Valid
student99@sub.domain.net : Valid
user123@example.io : Valid

INVALID EMAIL TESTS:

studentgmail.com : Invalid
@gmail.com : Invalid
student@ : Invalid
student@gmail : Invalid
student..name@gmail.com : Invalid
student@gmail..com : Invalid
student@-gmail.com : Invalid
student@gmail.c : Invalid
student name@gmail.com : Invalid
```

All six valid examples should return `true`, and all nine invalid examples should return `false`.

## 7. Limitations of the Regular Expression

Although our regular expression is useful, it has some limitations.

### 1. It cannot verify whether an email actually exists

For example:

```text
unknown123@gmail.com
```

This email might follow the correct format, but that does not mean the mailbox exists.

### 2. It cannot verify the identity of the owner

Even if an email address exists, the regular expression cannot determine whether it belongs to the person submitting it.

### 3. It does not support every valid email format

Some legitimate email addresses contain special characters that our expression does not allow. For example, certain valid addresses can contain apostrophes or other characters in their usernames.

### 4. It cannot guarantee that the domain receives emails

A correctly formatted domain does not necessarily have a working mail server.

### How can we verify that an email actually belongs to someone?

For a real application, we can use an email verification process:

1. The user enters their email address.
2. JavaScript checks whether its format is correct.
3. The application sends a verification email containing a unique link or code.
4. The user opens the link or enters the code.
5. The application confirms that the user can access that email inbox.

This is more reliable than regular expressions alone.

## 8. Conclusion

A JavaScript regular expression is a useful way to validate the basic format of email addresses. It helps identify common mistakes, such as missing `@` symbols, missing domain extensions and invalid characters.

However, **format validation is not the same as email verification**.

A regular expression can check whether an email looks correct, but it cannot guarantee that the email exists or belongs to a real person.

For professional applications, regular expressions should be combined with an email verification system.

## 9. Quick Revision

| Question | Answer |
|---|---|
| What is a regular expression? | A pattern used to match and validate text. |
| What does `^` mean? | Beginning of the string. |
| What does `$` mean? | End of the string. |
| What does `@` check? | The required separator in an email. |
| What does `+` mean? | One or more characters. |
| What does `*` mean? | Zero or more characters. |
| What does `.test()` return? | `true` or `false`. |
| Can regex confirm an email exists? | No. |
| How can we verify an email? | Send a confirmation link or code. |


## 2. Google Gemini
# JavaScript Email Validation Regex

This guide provides a practical, beginner-friendly JavaScript regular expression for validating basic email address formats, along with a breakdown, test suite, limitations, and an explanation of why syntax validation isn't enough.

## 1. Complete Regular Expression

```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
```

---

## 2. Detailed Explanation of Each Part

| Part | Meaning | Why It's There |
| :--- | :--- | :--- |
| `^` | Start of string | Ensures nothing precedes the local part (like a leading space or extra text). |
| `[^\s@]+` | One or more non-whitespace, non-`@` characters | Matches the **local part** (username) before `@` without allowing spaces or multiple `@` symbols. |
| `@` | Literal `@` symbol | Separates the username from the domain. |
| `[^\s@]+` | One or more non-whitespace, non-`@` characters | Matches the **domain name** (e.g., `gmail`, `university.edu`). |
| `\.` | Literal dot (`.`) | Separates the domain name from the top-level domain (TLD). Escaped because unescaped `.` matches any character. |
| `[^\s@]{2,}` | At least 2 non-whitespace, non-`@` characters | Matches the **TLD** (e.g., `com`, `org`, `tn`), blocking single-character endings. |
| `$` | End of string | Ensures nothing follows the TLD (like trailing spaces or extra text). |

---

## 3. Valid & Invalid Email Examples

### Valid Examples (5)
1. `student@university.edu`
2. `alex.mercer+lab@gmail.com`
3. `first_last-2026@sub.domain.org`
4. `user123@mail.tn`
5. `info@company.io`

### Invalid Examples (5)
1. `plainaddress` (missing `@` and domain)
2. `@missingusername.com` (missing local part)
3. `student@` (missing domain and TLD)
4. `student@domain` (missing dot and TLD)
5. `student name@domain.com` (contains a space)

---

## 4. JavaScript Test Code

```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const testEmails = [
  // Valid
  "student@university.edu",
  "alex.mercer+lab@gmail.com",
  "first_last-2026@sub.domain.org",
  "user123@mail.tn",
  "info@company.io",
  // Invalid
  "plainaddress",
  "@missingusername.com",
  "student@",
  "student@domain",
  "student name@domain.com"
];

for (const email of testEmails) {
  const isValid = emailRegex.test(email);
  console.log(`${email} -> ${isValid ? "VALID" : "INVALID"}`);
}
```

---

## 5. Expected Results

* `student@university.edu` -> **VALID**
* `alex.mercer+lab@gmail.com` -> **VALID**
* `first_last-2026@sub.domain.org` -> **VALID**
* `user123@mail.tn` -> **VALID**
* `info@company.io` -> **VALID**
* `plainaddress` -> **INVALID**
* `@missingusername.com` -> **INVALID**
* `student@` -> **INVALID**
* `student@domain` -> **INVALID**
* `student name@domain.com` -> **INVALID**

---

## 6. Limitations of This Regular Expression

* **Accepts some syntactically invalid addresses:** Because it uses `[^\s@]` instead of strict RFC rules, it allows things like `a..b@domain.com`, `user@-domain.com`, or `user@domain..com`.
* **Rejects some rare valid addresses:** Local mail delivery (e.g., `admin@localhost`) or certain internationalized/quoted local parts can fail this pattern.
* **No TLD allowlist:** It accepts invented endings like `user@example.zzzzzz` as long as they are at least 2 characters.
* **No length checks:** Email standards have practical length limits (such as 64 octets for the local part and 254 overall) that this regex doesn't enforce.

---

## 7. Why Regex Cannot Guarantee an Email Exists or Belongs to a Real Person

A regular expression only checks **string syntax**—it never talks to the network or any mail server. Even if an address matches the pattern:

* **No DNS or MX verification:** The domain might not exist, may have expired, or may not be configured to accept mail.
* **No mailbox check:** A domain can have valid mail servers while the specific inbox was deleted, disabled, or never created.
* **No ownership or identity proof:** Someone can type a friend's address, a typo (`gmial.com` if registered), or a disposable/bot inbox.

In real applications, pair basic format checks with **email verification** (sending a unique, time-limited confirmation link or code) and, if needed, abuse/rate-limiting controls.

## 3. Claude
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


## Team Observations
# Team Observations: Claude vs ChatGPT vs Gemini

> **Note:** This is Claude's opinion about general tendencies. Claude has not seen the ChatGPT or Gemini responses for this task, and it is one of the three tools compared. Check each point against the real responses before submitting.

| Area | Claude | ChatGPT | Gemini |
|---|---|---|---|
| Explanation style | Structured and detailed | Friendly and easy to follow | Concise overview, often with headings |
| Formatting | Tables and code blocks | Lists and headings | Headings and bullet points |
| Possible weakness | Can be long for beginners | Can add extra text | Can vary in depth |

## What to Check in the Real Responses

| Check | Claude | ChatGPT | Gemini |
|---|---|---|---|
| All required points included | x | x | x |
| All division and merge steps shown | x | x | x |
| Code runs without errors |x| | |
| Expected results match actual results | x | x | x|
| Limitations explained | x | x | x |
| Easy for a beginner to understand |x | x | x |

## Our Team's Conclusion

_Write which response was best and why, after testing all three._

