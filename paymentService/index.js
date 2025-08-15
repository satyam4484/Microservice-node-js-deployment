exports.handler = async () => {
    console.log("Payment service triggered");

    // Additional logs
    console.log("Processing payment...");
    
    // Simulate payment logic (add more logs if needed)
    const paymentStatus = "Payment Successful";
    console.log(`Payment status: ${paymentStatus}`);

    return {
        statusCode: 200,
        body: JSON.stringify({
            service: "Payment Service",
            status: paymentStatus
        }),
    };
};
