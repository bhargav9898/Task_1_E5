import React, { useState } from "react";
import { Dropdown, Select, Button, Space } from "antd";
import { FaFilter } from "react-icons/fa";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";

const { Option } = Select;

const Filtercom = ({ setFilters }) => {
  const [open, setOpen] = useState(false);
  const [userType, setUserType] = useState(null);
  const [role, setRole] = useState(null);

  const handleSearch = () => {
    setFilters({ userType, role });
    setOpen(false); // CLOSE DROPDOWN
  };

  const handleReset = () => {
    setUserType(null);
    setRole(null);
    setFilters({ userType: null, role: null });
    setOpen(false); // CLOSE DROPDOWN
  };

  return (
    <Dropdown
      open={open}
      onOpenChange={setOpen}
      trigger={["click"]}
      placement="bottomLeft"
      dropdownRender={() => (
        <div
          style={{
            width: 260,
            border: "1px solid #e5e7eb",
            borderRadius: 10,
            padding: 12,
            background: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          }}
        >
          {/* Header */}
          <div
            style={{
              fontWeight: 600,
              marginBottom: 12,
              borderBottom: "1px solid black",
              paddingBottom: 8,
            }}
          >
            Filter Options
          </div>

          <Space direction="vertical" style={{ width: "100%" }} size="middle">
            {/* User Type */}
            <div>
              <div style={{ fontSize: 12, marginBottom: 4 }}>User Type</div>
              <Select
                placeholder="Select User Type"
                style={{ width: "100%" }}
                allowClear
                value={userType}
                onChange={setUserType}
              >
                <Option value="Internal">Internal</Option>
                <Option value="External">External</Option>
              </Select>
            </div>

            {/* Role Name */}
            <div>
              <div style={{ fontSize: 12, marginBottom: 4 }}>Role Name</div>
              <Select
                placeholder="Select Role Name"
                style={{ width: "100%" }}
                allowClear
                value={role}
                onChange={setRole}
              >
                <Option value="Admin">Admin</Option>
                <Option value="User">User</Option>
              </Select>
            </div>

            {/* Buttons */}
            <Space style={{ width: "100%", justifyContent: "space-between" }}>
              <Button
                type="primary"
                icon={<SearchOutlined />}
                style={{ borderRadius: 20 }}
                onClick={handleSearch}
              >
                Search
              </Button>

              <Button
                icon={<ReloadOutlined />}
                style={{ borderRadius: 20 }}
                onClick={handleReset}
              >
                Reset
              </Button>
            </Space>
          </Space>
        </div>
      )}
    >
      <button className="bg-blue-700 text-white px-3 py-1 rounded-full flex items-center gap-2 hover:bg-blue-600 transition">
        <FaFilter />
        <span className="hidden sm:block cursor-pointer">Filter</span>
      </button>
    </Dropdown>
  );
};

export default Filtercom;
