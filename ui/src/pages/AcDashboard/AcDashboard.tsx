import { useEffect, useState } from "react";
import { getAcStatus } from "../../services/ac_api";

function AcDashboard() {
    const [livingRoomState, setLivingRoomState] = useState("off");
    const [bedroomState, setBedroomState] = useState("off");

    useEffect(() => {
        let cancelled = false;
        let timer: ReturnType<typeof setTimeout>;

        async function poll() {
            try {
                const livingRoomStatus = await getAcStatus("living-rooms");
                const bedroomStatus = await getAcStatus("bedrooms");
                setLivingRoomState(livingRoomStatus.info.state ?? "off");
                setBedroomState(bedroomStatus.info.state ?? "off");
                if (cancelled) return;

            } catch (error) {
                console.error("Failed to fetch AC status", error);
            }

            if (!cancelled) {
                timer = setTimeout(poll, 5_000);
            }
        }

        poll();

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, []);

    return (
        <>
            AC Dashboard!
            <br></br>
            Living room AC: {livingRoomState}
            <br></br>
            Bedroom AC: {bedroomState}
        </>
    )
}

export default AcDashboard;