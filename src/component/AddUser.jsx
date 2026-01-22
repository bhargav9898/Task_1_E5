import React, { useState, useEffect } from "react";

const AddUser = ({ open, setOpen }) => {
    const [formData, setFormData] = useState({
        userType: "",
        role: "",
        username: "",
        contact: "",
        email: "",
        secondaryEmail: "",
        department: "",
        position: "",
        address: "",
        active: true,
    });

    const onClose = () => {
        setOpen(false);
        setFormData({
            userType: "",
            role: "",
            username: "",
            contact: "",
            email: "",
            secondaryEmail: "",
            department: "",
            position: "",
            address: "",
            active: true,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // 🔒 Disable body scroll when drawer open
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "auto";
        return () => (document.body.style.overflow = "auto");
    }, [open]);

    if (!open) return null;

    return (
        <>
            {/* BACKDROP */}
            <div
                // onClick={onClose}
                // onTouchStart={onClose}
                style={{
                    position: "fixed",
                    inset: 0,
                    backgroundColor: "rgba(0,0,0,0.45)",
                    zIndex: 1000,
                }}
            />

            {/* DRAWER */}
            <div
                onClick={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                style={{
                    position: "fixed",
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: "100%",
                    maxWidth: "430px",
                    backgroundColor: "#fff",
                    zIndex: 1001,
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "-2px 0 8px rgba(0,0,0,0.15)",
                }}
            >
                {/* HEADER */}
                <div
                    style={{
                        padding: "10px 10px",
                        borderBottom: "1px solid #e5e7eb",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>
                        Add / Edit User
                    </h3>
                    <button
                        onClick={onClose}
                        style={{
                            border: "none",
                            background: "none",
                            fontSize: 22,
                            cursor: "pointer",
                        }}
                    >
                        ×
                    </button>
                </div>

                {/* BODY */}
                <div
                    style={{
                        flex: 1,
                        overflowY: "auto",
                        padding: "16px 20px",
                    }}
                >
                    {[
                        ["User Type", "userType", "select", ["Internal", "External"]],
                        ["Role Name", "role", "select", ["Admin", "User"]],
                        ["User Name", "username", "select", ["Internal", "External"]], // inside a Text In AddUser Like A Placeholder use Select
                        ["Contact No", "contact"],
                        ["Email ID", "email", "email"],
                        ["Secondary Email", "secondaryEmail", "email"],
                        ["Department", "department"],
                        ["Position", "position"],
                    ].map(([label, name, type = "text", options]) => (
                        <div key={name} style={{ marginBottom: 16 }}>
                            <label style={{ fontSize: 14 }}>{label}</label>
                            {type === "select" ? (
                                <select
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    style={inputStyle}
                                >
                                    <option value="">Select</option>
                                    {options.map((opt) => (
                                        <option key={opt} value={opt.toLowerCase()}>
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    type={type}
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    style={inputStyle}
                                />
                            )}
                        </div>
                    ))}

                    {/* ADDRESS */}
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ fontSize: 14 }}>Address</label>
                        <textarea
                            name="address"
                            rows={3}
                            value={formData.address}
                            onChange={handleChange}
                            style={{ ...inputStyle, resize: "vertical" }}
                        />
                    </div>
                </div>

                {/* FOOTER */}
                <div
                    style={{
                        borderTop: "1px solid #e5e7eb",
                        padding: "12px 20px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <label
                        style={{
                            fontSize: 15,
                            display: "flex",
                            alignItems: "center",
                            gap: 6,          // space between checkbox & text
                        }}
                    >
                        <input
                            type="checkbox"
                            name="active"
                            checked={formData.active}
                            onChange={handleChange}
                        />
                        Active
                    </label>


                    <div style={{ display: "flex", gap: 10 }}>
                        <button onClick={handleSubmit} style={saveBtn}>
                            Save
                        </button>
                        <button onClick={onClose} style={closeBtn}>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

/* 🔧 STYLES */
const inputStyle = {
    width: "100%",
    padding: "3px 6px", // For Input Size Decreas
    border: "1px solid #d9d9d9",
    borderRadius: 4,
    fontSize: 13,
    marginTop: 6,
};

const saveBtn = {
    padding: "8px 18px",
    backgroundColor: "#1890ff",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
};

const closeBtn = {
    padding: "8px 18px",
    backgroundColor: "#fff",
    border: "1px solid #d9d9d9",
    borderRadius: 4,
    cursor: "pointer",
};

export default AddUser;
