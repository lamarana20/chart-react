const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";

export const getPatientData = async (username, password, name) => {
    try {
        const basicAuth = btoa(`${username}:${password}`);
        const res = await fetch(API_URL, {
            headers: {
                "Authorization": `Basic ${basicAuth}`,
                "Content-Type": "application/json"
            }
        });

        const data = await res.json();
        return data.find(p => p.name === name); 
    } catch (err) {
        console.error("Error fetching patient data:", err);
        return null;
    }
};
