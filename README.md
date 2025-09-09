# ABM College CTF Challenge

A comprehensive Capture The Flag (CTF) competition website designed for ABM College students to practice cybersecurity skills.

## Overview

This CTF contains 9 medium-difficulty challenges covering:
- **Web Security**: HTML inspection, JavaScript obfuscation, SQL injection, weak authentication, information disclosure
- **Cryptography**: Caesar cipher, Base64 decoding
- **Digital Forensics**: Image metadata analysis, steganography

## Features

- Modern cyberpunk-themed UI with responsive design
- Interactive challenge pages with built-in tools
- Real-time flag validation
- Progress tracking with local storage
- Educational hints and explanations for each challenge

## Installation & Setup

### Option 1: Direct File Access
1. Extract the ZIP file to your desired location
2. Open `index.html` in any modern web browser
3. Start solving challenges!

### Option 2: Local Web Server (Recommended)
For the best experience, serve the files through a local web server:

```bash
# Using Python 3
cd abm_ctf
python3 -m http.server 8000

# Using Node.js (if you have it installed)
cd abm_ctf
npx serve .

# Using PHP (if you have it installed)
cd abm_ctf
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Challenge List

| Challenge | Category | Difficulty | Points 
| Hidden Message | Web Security | Medium | 100 | ABM{inspect_element_master} |
| Obscure Script | Web Security | Medium | 150 | ABM{js_deobfuscator_pro} |
| Ancient Secret | Cryptography | Medium | 120 | ABM{shift_cipher_solved} |
| Exif Explorer | Forensics | Medium | 130 | ABM{metadata_is_key} |
| Login Bypass | Web Security | Medium | 180 | ABM{sql_bypass_success} |
| Guess the Pass | Web Security | Medium | 110 | ABM{easy_password_found} |
| Encoded Message | Cryptography | Medium | 90 | ABM{base64_decoded_it} |
| Hidden in Plain Sight | Forensics | Medium | 200 | ABM{lsb_stego_revealed} |
| Robot's Secret | Web Security | Medium | 80 | ABM{robots_txt_found} |

**Total Points**: 1260

## File Structure

```
abm_ctf/
├── index.html              # Main homepage
├── styles.css              # Global stylesheet
├── script.js               # Main JavaScript functionality
├── challenge1.html         # Hidden Message challenge
├── challenge2.html         # Obscure Script challenge
├── challenge3.html         # Ancient Secret challenge
├── challenge4.html         # Exif Explorer challenge
├── challenge4_image.jpg    # Sample image with metadata
├── challenge5.html         # Login Bypass challenge
├── challenge6.html         # Guess the Pass challenge
├── challenge7.html         # Encoded Message challenge
├── challenge8.html         # Hidden in Plain Sight challenge
├── challenge8_stego.png    # Steganography challenge image
├── challenge9.html         # Robot's Secret challenge
├── robots.txt              # Robots.txt file for Challenge 9
├── secret-flag-file.txt    # Secret file referenced in robots.txt
└── README.md               # This file
```

## Educational Objectives

### Web Security Challenges
- **HTML Inspection**: Learn to use browser developer tools to find hidden information
- **JavaScript Obfuscation**: Practice deobfuscating and debugging JavaScript code
- **SQL Injection**: Understand authentication bypass techniques and their prevention
- **Weak Authentication**: Recognize common password vulnerabilities
- **Information Disclosure**: Learn about robots.txt security implications

### Cryptography Challenges
- **Caesar Cipher**: Practice classical cryptanalysis techniques
- **Base64 Decoding**: Understand encoding vs. encryption concepts

### Forensics Challenges
- **EXIF Metadata**: Learn to extract information from image metadata
- **Steganography**: Introduction to hidden data in images using LSB techniques

## Security Notes

⚠️ **Educational Use Only**: This CTF is designed for educational purposes. The vulnerabilities demonstrated should never be implemented in production systems.

### Key Learning Points:
- Never rely on client-side validation for security
- Always sanitize user input to prevent injection attacks
- Use strong authentication mechanisms
- Be cautious about information disclosure through configuration files
- Implement proper access controls instead of relying on obscurity

## Browser Compatibility

This CTF works best with modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- Local Storage API
- Modern CSS features (custom properties, backdrop-filter)

Tested browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Common Issues:

1. **Challenges not loading properly**
   - Ensure you're accessing via a web server (not file:// protocol)
   - Check browser console for JavaScript errors

2. **Images not displaying**
   - Verify all image files are in the same directory as HTML files
   - Check file permissions if using a local server

3. **Flag submission not working**
   - Ensure JavaScript is enabled in your browser
   - Check that you're entering flags in the exact format: ABM{...}

4. **Styling issues**
   - Clear browser cache and reload
   - Ensure styles.css is in the same directory as HTML files

## Credits

Created for ABM College cybersecurity education.

**Challenge Categories:**
- Web Security: 5 challenges
- Cryptography: 2 challenges  
- Digital Forensics: 2 challenges

**Total Development Time**: Designed as a comprehensive learning experience for intermediate-level cybersecurity students.

## License

This educational CTF is provided for learning purposes. Please use responsibly and only in authorized educational environments.

---

**Good luck, hacker!** 🚀

For questions or issues, please contact your instructor or the ABM College IT department.

