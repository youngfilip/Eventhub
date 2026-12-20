
import { useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

import api from "../../services/api";

import "./QRScanner.css";

function QRScanner() {
    const [ticketCode, setTicketCode] = useState("");
    const [message, setMessage] = useState("");
    const [result, setResult] = useState("");
    const [ticketDetails, setTicketDetails] = useState(null);
    const [loading, setLoading] = useState(false);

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

    const handleScanSuccess = (decodedText) => {
        const scanner = window.html5QrCodeScanner;

        if (scanner) {
            scanner.clear().catch(console.error);
            window.html5QrCodeScanner = null;
        }

        verifyTicket(decodedText);
    };

    const startScanner = () => {
        if (window.html5QrCodeScanner) return;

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

        window.html5QrCodeScanner = scanner;

        scanner.render(handleScanSuccess, () => {});
    };

    return (
        <div className="qr-scanner-page">
            <div className="qr-scanner-container">

                <h2>EventHub QR Ticket Scanner</h2>

                <p>
                    Scan an attendee's QR ticket or enter
                    the ticket code manually.
                </p>

                <div id="qr-reader"></div>

                <button
                    type="button"
                    onClick={startScanner}
                    disabled={loading}
                    className="scanner-button"
                >
                    Start Camera Scanner
                </button>

                <div className="manual-verification">
                    <h3>Verify Ticket Manually</h3>

                    <input
                        type="text"
                        placeholder="Enter ticket code"
                        value={ticketCode}
                        onChange={(event) =>
                            setTicketCode(event.target.value)
                        }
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
                        {message}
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

            </div>
        </div>
    );
}

export default QRScanner;
