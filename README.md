# ID Obfuscator Service

A robust and secure service for generating short, unique, and non-sequential IDs (e.g., `TDsO6`), ideal for user-friendly URLs and hiding business metrics.

## 🚀 What This Project Does

This project is a microservice (or module) that transforms sequential database IDs (e.g., `1,000,001`) into short, visually random alphanumeric strings.

**Key Features:**
*   **Guaranteed Uniqueness**: Based on a MySQL `AUTO_INCREMENT` table.
*   **Non-Sequential**: Sequential inputs (e.g., 1, 2, 3) result in visually distinct and distant hashes.
*   **Reversible (Optional)**: The underlying technology supports reversion, though this project focuses on secure one-way generation.
*   **Profanity Blocking**: Automatically prevents the generation of offensive English words in IDs.

## 🛠 Technologies & Libraries

*   **Node.js** (v20+): Runtime (leveraging native features like `--env-file` and `node:test`).
*   **TypeScript**: Core language.
*   **MySQL2**: High-performance database driver.
*   **Sqids**: The main obfuscation library (successor to Hashids).

## 🔐 How Obfuscation Works (The Secret Sauce)

The core usage of this project lies in the `EncoderProvider`. We utilize the **Sqids** library with an additional security layer based on a secret key.

### Why Sqids?
Unlike generating long cryptographic hashes (like MD5 or SHA256) or using simple Base62 (which is predictable: `1`->`b`, `2`->`c`), Sqids offers:
1.  **Short IDs**: Generates compact strings (e.g., 4 characters).
2.  **Custom Alphabet**: Allows shuffling the characters used for encoding.
3.  **Visual Security**: `1` becomes `86Rf` and `2` becomes `Qw3x` (no apparent pattern).

### The Implemented Algorithm
To ensure no one can predict IDs without authorization, we implemented the following logical separation:

1.  **Secret Key (`shuffleAlphabet` + Secret)**: 
    *   Before Sqids even touches the data, we take the standard Base62 alphabet (`0-9a-zA-Z`) and **shuffle it deterministically** using your unique `OBFUSCATION_SECRET` from `.env`. 
    *   This step uses a custom Fisher-Yates shuffle algorithm implemented internally, ensuring the alphabet order is unique to your project.

2.  **Encoding (Sqids)**: 
    *   We pass this **custom shuffled alphabet** to the Sqids library.
    *   Sqids then handles the mathematical encoding, ensuring the ID is short, non-sequential, and free of profanity (using its internal blocklist logic).

**Result**: Even knowing we use Sqids, without your `OBFUSCATION_SECRET` to reproduce the initial shuffle, it is impossible to predict or replicate the ID generation.

## ⚙️ Configuration & Dependencies

### Environment Variables (.env)
Create a `.env` file in the root directory:

```properties
# Database
DB_HOST=localhost
DB_PORT=3306
MYSQL_USER=user
MYSQL_PASSWORD=password
MYSQL_DATABASE=id_obfuscator_db

# Obfuscation Secret (NEVER SHARE THIS)
# Change this to a long, random string
OBFUSCATION_SECRET=my-ultra-secure-secret-key-123
```

### External Resources (MySQL)
A simple table is required to control the sequence. The migration script is located at `src/migrations/001_initial_schema.sql`.

**Table Structure:**
```sql
CREATE TABLE id_sequences (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) AUTO_INCREMENT = 1000000;
```
*We start at 1,000,000 to ensure IDs have at least 4 characters.*

## 🏃‍♂️ How to Run

### Installation
```bash
npm install
```

### Start Database (Docker)
```bash
docker-compose up -d
```

### Run Migration
```bash
npm run migrate
```

### Run Application
```bash
npm run start
```

### Run Tests
We use the native Node.js test runner:
```bash
npm run test
```
