# Random Password Generator

A secure, client-side random password generator with an intuitive interface that puts you in control of your password complexity.

## Features

- **Adjustable Length** — Choose a password length between 8 and 32 characters using a slider or number input.
- **Character Set Toggles** — Independently include or exclude:
  - Uppercase letters (A–Z)
  - Numbers (0–9)
  - Symbols (!@#$%^&\* etc.)
- **One-Click Generation** — Generate a new password instantly with a single click.
- **Copy to Clipboard** — Copy the generated password with one click — no manual selection needed.
- **Strength Meter** — Visual indicator (Weak / Medium / Strong) that evaluates password strength based on length and character diversity.
- **Client-Side Only** — No data is ever sent to a server. All generation happens locally in your browser.

## Requirements

### Logic

- Character sets are strictly enforced based on user selection (e.g., if "Numbers" is unchecked, the password will never contain a digit).
- Password length is configurable between **8** and **32** characters.
- At least one character set must be selected before generation.

### Frontend

- Slider or numeric input for password length.
- Checkboxes for:
  - Include Uppercase
  - Include Numbers
  - Include Symbols
- A "Generate" button to produce the password.
- A display area showing the generated password.
- A "Copy to Clipboard" button adjacent to the result.
- A strength meter displaying Weak / Medium / Strong.

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/random-password-generator.git
   ```
2. Open `index.html` in your browser — no build step required.

## Usage

1. Set the desired password length using the slider (8–32).
2. Check or uncheck character set options (Uppercase, Numbers, Symbols).
3. Click **Generate** to create a new password.
4. Use the **Copy** button to copy the password to your clipboard.
5. Observe the strength meter to gauge your password's security.

## How It Works

The generator builds a character pool from the enabled character sets, then randomly selects characters from that pool to assemble the password. If the user toggles off a character set, those characters are excluded entirely from the pool, ensuring strict adherence to preferences.

## Tech Stack

- Vanilla JavaScript (ES6+)
- HTML5
- CSS3
- No external libraries or frameworks

## Tools You May Use

| Tool         | Purpose                                  |
|--------------|------------------------------------------|
| JavaScript   | Core password generation logic           |
| HTML / CSS   | Frontend structure and styling           |
| Vercel       | Deployment and hosting                   |
| GitHub       | Version control and source hosting       |

## License

MIT
