const { LambdaClient, InvokeCommand } = require("@aws-sdk/client-lambda");
const lambda = new LambdaClient();

exports.handler = async (event) => {
    console.log("Order request received");
    console.log("Event:", JSON.stringify(event));

    const domainName = event.requestContext?.domainName || process.env.API_DOMAIN;
    const stage = event.requestContext?.stage || "Prod";

    let authResponse;
    try {
        console.log("Invoking auth lambda:", process.env.AUTH_FUNCTION_NAME);
        const command = new InvokeCommand({
            FunctionName: process.env.AUTH_FUNCTION_NAME,
            Payload: Buffer.from(JSON.stringify({
                orderId: "1234",
                domainName,
                stage
            })),
        });
        const result = await lambda.send(command);
        authResponse = JSON.parse(Buffer.from(result.Payload).toString());
    } catch (err) {
        console.error("Error invoking auth lambda:", err);
        authResponse = { error: "Auth failed", details: err.message };
    }

    return {
        statusCode: 200,
        body: JSON.stringify({
            service: "Order Service",
            authResponse
        }),
    };
};
