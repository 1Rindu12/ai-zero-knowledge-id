
function simulateUserVerification(callback) {
    setInterval(() => {
        const mockClaim = {
            statement: "I am over 18 years old and reside in an allowed jurisdiction.",
            secretData: {
                birthYear: 1995,
                countryCode: "ID",
                idHash: "0xabc123..."
            },
            context: {
                ipAddress: "114.122.x.x",
                deviceFingerprint: "hash_456def"
            }
        };
        callback(mockClaim);
    }, 10000);
}

module.exports = { simulateUserVerification };
