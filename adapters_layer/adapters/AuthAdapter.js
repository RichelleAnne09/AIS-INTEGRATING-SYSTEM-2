export const create = async (profile) => {
    const transformedProfile = {
        name: profile.firstName + " " + profile.lastName,
        birthdate: profile.dob,
        program: profile.course + " " + profile.major, // ✅ fixed: profie → profile
        address: profile.address,
        studentStatus: profile.status
    }

    try {
        const response = await fetch(
            "https://ais-simulated-legacy.onrender.com/api/students",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(transformedProfile)
            }
        );

        const result = await response.json();
        return result; // ✅ return result
    } catch (error) {
        console.error("AIS API failed:", error.message);
        return null;
    }
}