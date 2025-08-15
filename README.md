
# 🛒 Order → Auth → Payment Microservices Flow

A serverless microservices architecture built on **AWS Lambda**, **API Gateway**, and **AWS SAM**.  
This project demonstrates an event-driven flow:

1. **Order Service** → Receives incoming API requests.
2. **Auth Service** → Performs authentication, then calls Payment.
3. **Payment Service** → Handles payment processing (HTTP endpoint).

---

## 📂 Project Structure

```

.
├── orderService/     # Order Lambda code
├── authService/      # Auth Lambda code
├── paymentService/   # Payment Lambda code
└── template.yaml     # AWS SAM template

```

---

## ⚡ Architecture

```

\[ API Gateway /order ]
|
OrderFunction (Lambda)
|
v
AuthFunction (Lambda)
|
v
\[ API Gateway /payment ]
|
PaymentFunction (Lambda)

````

- **Order Service** invokes **Auth Service** directly (Lambda → Lambda).
- **Auth Service** calls **Payment Service** via API Gateway using Axios.
- Services communicate via environment variables for flexibility.

---

## 🛠 Prerequisites

- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html) configured with credentials.
- [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html) installed.
- Node.js 18.x or higher.

---

## 🚀 Deployment

Run the guided deployment for first-time setup:

```bash
sam build
sam deploy --guided
````

During `--guided` deployment:

* Enter a **stack name** (e.g., `order-auth-payment-stack`).
* Choose a **region** (e.g., `ap-south-1`).
* Allow SAM to create IAM roles for Lambda functions.
* Save the settings to `samconfig.toml` for next time.

After first deployment, you can redeploy with:

```bash
sam build && sam deploy
```

---

## 🔍 Testing

### 1. Get the API Base URL

After deployment, check the output:

```bash
aws cloudformation describe-stacks \
    --stack-name order-auth-payment-stack \
    --query "Stacks[0].Outputs"
```

Look for `ApiBaseUrl`.

### 2. Call the Order API

```bash
curl -X GET "<ApiBaseUrl>/order"
```

You should see JSON showing the full **Order → Auth → Payment** chain.

---

## 🧹 Cleanup

To remove all deployed resources:

```bash
sam delete
```
