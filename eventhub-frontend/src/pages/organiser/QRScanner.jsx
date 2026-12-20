
import { useState, useRef, useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

import api from "../../services/api";

import "./QRScanner.css";

function QRScanner() {
    const scannerRef = useRef(null);

    const [ticketCode, setTicketCode] = useState("");
    const [message, setMessage] = useState("");
    const [result, setResult] = useState("");
    const [ticketDetails, setTicketDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const [scannerActive, setScannerActive] = useState(false);

    const stopScanner = async () => {
        if (scannerRef.current) {
            const scanner = scannerRef.current;
            scannerRef.current = null;

            try {
                await scanner.clear();
            } catch (error) {
                console.error("Scanner cleanup failed:", error);
            }
        }

        setScannerActive(false);
    };

    const verifyTicket = async (code) => {
        const cleanedCode = code.trim();

        if (!cleanedCode) {
            setMessage("Please enter a ticket code.");
            setResult("error");
            setTicketDetails(null);
            return;
        }

        setLoading(true);
        setMessage("");
        setResult("");
        setTicketDetails(null);

        try {
            const response = await api.post(
                "/ticket-verification",
                { ticketCode: cleanedCode }
            );

            setMessage(response.data.message);
            setResult("success");
            setTicketDetails(response.data.ticket);
            setTicketCode("");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Ticket verification failed."
            );

            setResult("error");

            setTicketDetails(
                error.response?.data?.ticket || null
            );

        } finally {
            setLoading(false);
        }
    };

    const handleScanSuccess = async (decodedText) => {
        await stopScanner();
        await verifyTicket(decodedText);
    };

    const startScanner = () => {
        if (scannerRef.current || loading) return;

        setMessage("");
        setResult("");
        setTicketDetails(null);

        const scanner = new Html5QrcodeScanner(
            "qr-reader",
            {
                fps: 10,
                qrbox: { width: 250, height: 250 }
            },
            false
        );

        scannerRef.current = scanner;
        setScannerActive(true);

        scanner.render(
            handleScanSuccess,
            () => {}
        );
    };

    const scanNextTicket = async () => {
        await stopScanner();

        setMessage("");
        setResult("");
        setTicketDetails(null);
        setTicketCode("");

        startScanner();
    };

    useEffect(() => {
        return () => {
            if (scannerRef.current) {
                scannerRef.current.clear().catch(console.error);
                scannerRef.current = null;
            }
        };
    }, []);

    return (
        <div className="qr-scanner-page">
            <div className="qr-scanner-container">

                <h2>EventHub QR Ticket Scanner</h2>

                <p>
                    Scan an attendee's QR ticket or enter
                    the ticket code manually.
                </p>

                <div id="qr-reader"></div>

                {!scannerActive && !message && (
                    <button
                        type="button"
                        onClick={startScanner}
                        disabled={loading}
                        className="scanner-button"
                    >
                        Start Camera Scanner
                    </button>
                )}

                {scannerActive && (
                    <p className="scanner-active-message">
                        Camera scanner is active. Position the
                        attendee's QR code inside the scanning area.
                    </p>
                )}

                <div className="manual-verification">
                    <h3>Verify Ticket Manually</h3>

                    <input
                        type="text"
                        placeholder="Enter ticket code"
                        value={ticketCode}
                        onChange={(event) =>
                            setTicketCode(event.target.value)
                        }
                        disabled={loading}
                    />

                    <button
                        type="button"
                        onClick={() => verifyTicket(ticketCode)}
                        disabled={loading}
                        className="scanner-button"
                    >
                        {loading ? "Verifying..." : "Verify Ticket"}
                    </button>
                </div>

                {message && (
                    <div className={`scanner-result ${result}`}>
                        <strong>
                            {result === "success"
                                ? "Ticket Accepted"
                                : "Verification Warning"}
                        </strong>

                        <p>{message}</p>
                    </div>
                )}

                {ticketDetails && (
                    <div className="ticket-details">
                        <h3>Ticket Information</h3>

                        <p>
                            <strong>Attendee:</strong>{" "}
                            {ticketDetails.attendeeName}
                        </p>

                        <p>
                            <strong>Email:</strong>{" "}
                            {ticketDetails.attendeeEmail}
                        </p>

                        <p>
                            <strong>Event:</strong>{" "}
                            {ticketDetails.event?.title || "Unavailable"}
                        </p>

                        <p>
                            <strong>Location:</strong>{" "}
                            {ticketDetails.event?.location || "Unavailable"}
                        </p>

                        <p>
                            <strong>Event Date:</strong>{" "}
                            {ticketDetails.event?.date
                                ? new Date(ticketDetails.event.date)
                                    .toLocaleDateString()
                                : "Unavailable"}
                        </p>

                        <p>
                            <strong>Ticket Category:</strong>{" "}
                            {ticketDetails.ticketCategory?.name || "Unavailable"}
                        </p>

                        <p>
                            <strong>Ticket Code:</strong>{" "}
                            {ticketDetails.ticketCode}
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            {ticketDetails.status}
                        </p>

                        {ticketDetails.checkedInAt && (
                            <p>
                                <strong>Checked In:</strong>{" "}
                                {new Date(ticketDetails.checkedInAt)
                                    .toLocaleString()}
                            </p>
                        )}
                    </div>
                )}

                {message && (
                    <button
                        type="button"
                        onClick={scanNextTicket}
                        disabled={loading}
                        className="scan-next-button"
                    >
                        Scan Next Ticket
                    </button>
                )}

            </div>
        </div>
    );
}

export default QRScanner;
