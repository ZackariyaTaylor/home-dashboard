import { useEffect } from "react";
import { getAcStatus } from "../../services/ac_api";

function AcDashboard() {
    useEffect(() => {
        let cancelled = false;
        let timer: ReturnType<typeof setTimeout>;

        async function poll() {
            try {
                const status = await getAcStatus("living-rooms");
                console.log(status);
                if (cancelled) return;

            } catch (error) {
                console.error("Failed to fetch AC status", error);
            }

            if (!cancelled) {
                timer = setTimeout(poll, 5_000);
            }
        }

        // poll();

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, []);

    return (
        <>
            AC Dashboard!
        </>
    )
}

export default AcDashboard;