

export async function getAcStatus(acUnit: string): Promise<any> {
    const response = await fetch(`/air-conditioning/status/${acUnit}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get AC status for ${acUnit}: ${errorText}`);
    }

    const data = await response.json();
    return data;
}