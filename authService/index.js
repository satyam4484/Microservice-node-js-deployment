const axios = require('axios');

exports.handler = async (event) => {
    console.log("Auth service event:", JSON.stringify(event, null, 2));

    // Normally authentication logic here
    const isAuthenticated = true;
    console.log("Authentication status:", isAuthenticated);

    if (!isAuthenticated) {
        console.log("Authentication failed");
        return {
            statusCode: 403,
            body: JSON.stringify({ error: "Authentication failed" }),
        };
    }

    // Use domain & stage from event payload
    const baseUrl = `https://${event.domainName || process.env.API_DOMAIN}/${event.stage || "Prod"}`;
    const paymentApiUrl = `${baseUrl}${process.env.PAYMENT_PATH}`;
    console.log("Constructed baseUrl:", baseUrl);
    console.log("Constructed paymentApiUrl:", paymentApiUrl);

    let paymentResponse;
    try {
        console.log("Sending GET request to payment API...");
        const resp = await axios.get(paymentApiUrl);
        paymentResponse = resp.data;
        console.log("Payment API response:", JSON.stringify(paymentResponse, null, 2));
    } catch (err) {
        paymentResponse = { error: err.message };
        console.error("Error calling payment API:", err);
    }

    const response = {
        statusCode: 200,
        body: JSON.stringify({
            service: "Auth Service",
            paymentResponse
        }),
    };
    console.log("Returning response:", JSON.stringify(response, null, 2));
    return response;
};
