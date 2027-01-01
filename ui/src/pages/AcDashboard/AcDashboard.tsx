import { useEffect, useState } from "react";
import { getAcStatus, setAcState } from "../../services/ac_api";

function AcDashboard() {
    const [livingRoomState, setLivingRoomState] = useState("unknown");
    const [bedroomState, setBedroomState] = useState("unknown");

    useEffect(() => {
        let cancelled = false;
        let timer: ReturnType<typeof setTimeout>;

        async function poll() {
            try {
                const livingRoomStatus = await getAcStatus("living-rooms");
                const bedroomStatus = await getAcStatus("bedrooms");

                setLivingRoomState(livingRoomStatus.info.state ?? "unknown");
                setBedroomState(bedroomStatus.info.state ?? "unknown");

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

    const toggleAcState = async (acUnit: string, state: string) => {
        await setAcState(acUnit, state);
    }

    return (
        <>
            <h1>AC Dashboard</h1>
            <br/><br/>
            Living room AC: {livingRoomState}
            <br/>
            <button onClick={() => toggleAcState("living-rooms", "on")}>Turn on</button>
            <button onClick={() => toggleAcState("living-rooms", "off")}>Turn off</button>
            <br/><br/>
            Bedroom AC: {bedroomState}
            <br/>
            <button onClick={() => toggleAcState("bedrooms", "on")}>Turn on</button>
            <button onClick={() => toggleAcState("bedrooms", "off")}>Turn off</button>
        </>
    )
}

export default AcDashboard;