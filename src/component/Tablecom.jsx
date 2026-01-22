import React, { useState } from "react";
import { Table, Button, Tooltip } from "antd";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { IoKey } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useEffect } from "react";


const { Column } = Table;

// Sample data
const data = [
  {
    key: "1",
    active: "Yes",
    usertype: "Internal",
    firstName: "Amit Sharma",
    lastName: "Neha Sharma",
    rolename: "Admin",
    emailid: "amit.sharma@gmail.com",
    phonenum: "9876543210",
    address: "Delhi Rohini Sector 11",
  },
  {
    key: "2",
    active: "No",
    usertype: "External",
    firstName: "Rahul Mehta",
    lastName: "Pooja Mehta",
    rolename: "User",
    emailid: "rahul.mehta@gmail.com",
    phonenum: "9123456789",
    address: "Mumbai Andheri East",
  },
  {
    key: "3",
    active: "Yes",
    usertype: "Internal",
    firstName: "Suresh Patel",
    lastName: "Rina Patel",
    rolename: "User",
    emailid: "suresh.patel@gmail.com",
    phonenum: "9988776655",
    address: "Ahmedabad Navrangpura",
  },
  {
    key: "4",
    active: "No",
    usertype: "Internal",
    firstName: "Vikas Verma",
    lastName: "Kavita Verma",
    rolename: "User",
    emailid: "vikas.verma@gmail.com",
    phonenum: "9012345678",
    address: "Jaipur Malviya Nagar",
  },
  {
    key: "5",
    active: "Yes",
    usertype: "Internal",
    firstName: "Rohit Jain",
    lastName: "Anita Jain",
    rolename: "User",
    emailid: "rohit.jain@gmail.com",
    phonenum: "8899001122",
    address: "Indore Vijay Nagar",
  },
  {
    key: "6",
    active: "No",
    usertype: "Internal",
    firstName: "Kunal Shah",
    lastName: "Priya Shah",
    rolename: "User",
    emailid: "kunal.shah@gmail.com",
    phonenum: "9345678123",
    address: "Surat Adajan",
  },
  {
    key: "7",
    active: "Yes",
    usertype: "Internal",
    firstName: "Deepak Yadav",
    lastName: "Sunita Yadav",
    rolename: "Admin",
    emailid: "deepak.yadav@gmail.com",
    phonenum: "8765432190",
    address: "Noida Sector 62",
  },
  {
    key: "8",
    active: "Yes",
    usertype: "Internal",
    firstName: "Arjun Malhotra",
    lastName: "Sneha Malhotra",
    rolename: "User",
    emailid: "arjun.m@gmail.com",
    phonenum: "7654321987",
    address: "Chandigarh Sector 17",
  },
  {
    key: "9",
    active: "Yes",
    usertype: "Internal",
    firstName: "Harshil Shah",
    lastName: "Meena Shah",
    rolename: "Admin",
    emailid: "harshil.shah@gmail.com",
    phonenum: "9988112233",
    address: "Vadodara Alkapuri",
  },
  {
    key: "10",
    active: "No",
    usertype: "External",
    firstName: "Yash Thakkar",
    lastName: "Hetal Thakkar",
    rolename: "User",
    emailid: "yash.thakkar@gmail.com",
    phonenum: "8877665544",
    address: "Bhavnagar Kalanala",
  },
  {
    key: "11",
    active: "Yes",
    usertype: "Internal",
    firstName: "Ankit Mishra",
    lastName: "Ritu Mishra",
    rolename: "Admin",
    emailid: "ankit.qa@gmail.com",
    phonenum: "9090909090",
    address: "Lucknow Gomti Nagar",
  },
  {
    key: "12",
    active: "No",
    usertype: "Internal",
    firstName: "Tarun Kapoor",
    lastName: "Nisha Kapoor",
    rolename: "User",
    emailid: "tarun.k@gmail.com",
    phonenum: "9191919191",
    address: "Amritsar Mall Road",
  },
  {
    key: "13",
    active: "Yes",
    usertype: "Internal",
    firstName: "Bhavesh Patel",
    lastName: "Jigna Patel",
    rolename: "User",
    emailid: "bhavesh.support@gmail.com",
    phonenum: "9000111222",
    address: "Rajkot Kalawad Road",
  },
  {
    key: "14",
    active: "Yes",
    usertype: "External",
    firstName: "Manish Gupta",
    lastName: "Pallavi Gupta",
    rolename: "User",
    emailid: "manish.g@gmail.com",
    phonenum: "9888776655",
    address: "Bhopal MP Nagar",
  },
  {
    key: "15",
    active: "Yes",
    usertype: "Internal",
    firstName: "Sanjay Rana",
    lastName: "Komal Rana",
    rolename: "User",
    emailid: "sanjay.rana@gmail.com",
    phonenum: "9777665544",
    address: "Dehradun Rajpur Road",
  },
  {
    key: "16",
    active: "No",
    usertype: "Internal",
    firstName: "Nikhil Joshi",
    lastName: "Kavita Joshi",
    rolename: "Admin",
    emailid: "nikhil.joshi@gmail.com",
    phonenum: "9666554433",
    address: "Pune Wakad",
  },
  {
    key: "17",
    active: "Yes",
    usertype: "Internal",
    firstName: "Rakesh Solanki",
    lastName: "Kiran Solanki",
    rolename: "User",
    emailid: "rakesh.dev@gmail.com",
    phonenum: "9555443322",
    address: "Udaipur Hiran Magri",
  },
  {
    key: "18",
    active: "No",
    usertype: "External",
    firstName: "Pratik Desai",
    lastName: "Sejal Desai",
    rolename: "User",
    emailid: "pratik.desai@gmail.com",
    phonenum: "9444332211",
    address: "Valsad Tithal Road",
  },
  {
    key: "19",
    active: "Yes",
    usertype: "Internal",
    firstName: "Kiran Kulkarni",
    lastName: "Sneha Kulkarni",
    rolename: "User",
    emailid: "kiran.hr@gmail.com",
    phonenum: "9333222110",
    address: "Kolhapur Rankala",
  },
  {
    key: "20",
    active: "No",
    usertype: "Internal",
    firstName: "Mayur Patil",
    lastName: "Aarti Patil",
    rolename: "User",
    emailid: "mayur.patil@gmail.com",
    phonenum: "9222111009",
    address: "Nashik College Road",
  },
  {
    key: "21",
    active: "Yes",
    usertype: "Internal",
    firstName: "Pankaj Tripathi",
    lastName: "Rashmi Tripathi",
    rolename: "Admin",
    emailid: "pankaj.admin@gmail.com",
    phonenum: "9111222333",
    address: "Varanasi Lanka",
  },
  {
    key: "22",
    active: "No",
    usertype: "Internal",
    firstName: "Abhishek Singh",
    lastName: "Shweta Singh",
    rolename: "User",
    emailid: "abhishek.s@gmail.com",
    phonenum: "9000998877",
    address: "Patna Boring Road",
  },
  {
    key: "23",
    active: "No",
    usertype: "Internal",
    firstName: "Naveen Choudhary",
    lastName: "Pooja Choudhary",
    rolename: "User",
    emailid: "naveen.m@gmail.com",
    phonenum: "9888997766",
    address: "Kota Talwandi",
  },
  {
    key: "24",
    active: "No",
    usertype: "External",
    firstName: "Siddharth Roy",
    lastName: "Ananya Roy",
    rolename: "Admin",
    emailid: "siddharth.roy@gmail.com",
    phonenum: "9777888999",
    address: "Kolkata Salt Lake",
  },
  {
    key: "25",
    active: "Yes",
    usertype: "Internal",
    firstName: "Mohit Bansal",
    lastName: "Ruchi Bansal",
    rolename: "User",
    emailid: "mohit.dev@gmail.com",
    phonenum: "9666777888",
    address: "Gurgaon DLF Phase 3",
  },
];

const TABLE_BODY_HEIGHT = 360;

const Tablecom = ({ filters }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");

  // Filtered data by search term
  const filteredData = data.filter((item) => {
    // Search filter
    const matchesSearch =
      item.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.emailid.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.rolename.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.usertype.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.active.toLowerCase().includes(searchTerm.toLowerCase());

    // Dropdown filters
    const matchesUserType =
      !filters?.userType || item.usertype === filters.userType;

    const matchesRole =
      !filters?.role || item.rolename === filters.role;

    return matchesSearch && matchesUserType && matchesRole;
  });


  useEffect(() => {
    // setCurrentPage(1);
  }, [filters, searchTerm]);

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);
  const pageData = filteredData.slice(startIndex, endIndex);

  return (
    <div className="h-full p-3 bg-white flex flex-col">
      {/* SEARCH */}
      <Tooltip title="Search">
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl py-1.5 px-3 mb-2 w-full sm:w-[280px] transition">
          <CiSearch className="text-gray-500 text-sm sm:text-base" />
          <input
            className="outline-none w-full bg-transparent text-sm sm:text-base"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </Tooltip>

      {/* TABLE */}
      <div className="h-full overflow-auto">
        <Table
          dataSource={pageData}
          pagination={false}
          sticky
          size="small"
          scroll={{ y: TABLE_BODY_HEIGHT, x: "max-content" }}
        >
          {/* Action Column */}
          <Column
            title="Action"
            render={() => (
              <div className="flex gap-1.5">
                <FaEdit className="cursor-pointer" size={"15"} />
                <MdDelete className="cursor-pointer" size={"15"} />
                <IoKey className="cursor-pointer" size={"15"} />
              </div>
            )}
          />

          {/* Active Column with sorter */}
          <Column
            title="Active"
            dataIndex="active"
            sorter={(a, b) => a.active.localeCompare(b.active)}
            render={(active) => (
              <Button
                size={'small'}
                variant="outlined"
                type={active === "Yes" ? "primary" : "default"}
                danger={active === "No"}
              >
                {active}
              </Button>
            )}
          />

          {/* User Type Column with sorter */}
          <Column
            title="User Type"
            dataIndex="usertype"
            sorter={(a, b) => a.usertype.localeCompare(b.usertype)}
          />

          {/* Other Columns with sorter */}
          <Column
            title="User Name"
            dataIndex="firstName"
            sorter={(a, b) => a.firstName.localeCompare(b.firstName)}
          />
          <Column
            title="Client Name"
            dataIndex="lastName"
            sorter={(a, b) => a.lastName.localeCompare(b.lastName)}
          />
          <Column
            title="Role"
            dataIndex="rolename"
            sorter={(a, b) => a.rolename.localeCompare(b.rolename)}
          />
          <Column
            title="Email"
            dataIndex="emailid"
            sorter={(a, b) => a.emailid.localeCompare(b.emailid)}
          />
          <Column
            title="Phone"
            dataIndex="phonenum"
            sorter={(a, b) => a.phonenum.localeCompare(b.phonenum)}
          />
          <Column
            title="Address"
            dataIndex="address"
            sorter={(a, b) => a.address.localeCompare(b.address)}
          />
        </Table>
      </div>

      {/* PAGINATION - IMPROVED */}
      <div className="w-full border-t pt-3 border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-start sm:justify-end gap-3">

          {/* Showing text - Left side on desktop, top on mobile */}
          <div className="text-xs sm:text-sm text-gray-600 text-center sm:text-left order-1 sm:order-1">
            Showing {startIndex + 1}–{endIndex} of {totalItems} entries
          </div>

          {/* Controls - Right side on desktop, bottom on mobile */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 order-2 sm:order-2">

            {/* Previous button */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="
                min-w-[32px] h-[32px] 
                px-2 py-1 
                rounded 
                border border-gray-300 
                bg-white 
                hover:bg-gray-50 
                disabled:opacity-40 
                disabled:cursor-not-allowed
                transition-all
                flex items-center justify-center
              "
              aria-label="Previous page"
            >
              <LeftOutlined className="text-xs" />
            </button>

            {/* Current page indicator */}
            <span className="
              min-w-[32px] h-[32px] 
              px-3 py-1 
              rounded 
              bg-blue-50 
              border border-blue-200 
              text-xs sm:text-sm 
              font-medium 
              text-blue-600
              flex items-center justify-center
            ">
              {currentPage}
            </span>

            {/* Next button */}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="
                min-w-[32px] h-[32px] 
                px-2 py-1 
                rounded 
                border border-gray-300 
                bg-white 
                hover:bg-gray-50 
                disabled:opacity-40 
                disabled:cursor-not-allowed
                transition-all
                flex items-center justify-center
              "
              aria-label="Next page"
            >
              <RightOutlined className="text-xs" />
            </button>

            {/* Page size selector */}
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="
                hidden md:block
                h-[32px] 
                rounded 
                border border-gray-300 
                px-2 py-1 
                bg-white 
                text-xs sm:text-sm
                cursor-pointer
                hover:border-gray-400
                transition-colors
                min-w-[90px]
              "
            >
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
              <option value={50}>50 / page</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tablecom;







// import React from 'react';
// import { Table, Button } from 'antd';
// import { FaEdit } from "react-icons/fa";
// import { MdDelete } from "react-icons/md";
// import { IoKey } from "react-icons/io5";
// import { CiSearch } from "react-icons/ci";

// const { Column, ColumnGroup } = Table;

// const data = [

// ];

// const Tablecom = () => (
//   <div className="p-2 md:p-4 w-full">
//     {/* Search box */}
//     <div className='flex border bg-white mb-3 rounded-xl py-2 px-3 gap-2 items-center w-full max-w-md mx-auto'>
//       <CiSearch className="text-lg md:text-xl" />
//       <input
//         type="text"
//         className='outline-none w-full text-sm md:text-base'
//         placeholder='Search'
//       />
//     </div>

//     {/* Responsive Table */}
//     <Table
//       dataSource={data}
//       pagination={{
//         pageSize: 10,
//         total: data.length,
//         showSizeChanger: false,
//       }}
//       size='small'
//       scroll={{ x: 'max-content' }} // horizontal scroll on small screens
//       className="overflow-auto"
//       rowClassName="hover:bg-gray-50"
//     >
//       <ColumnGroup>
//         <Column
//           title="Action"
//           key="action"
//           render={() => (
//             <div className='flex gap-2 flex-wrap md:flex-nowrap'>
//               <FaEdit className='cursor-pointer text-sm md:text-base' />
//               <MdDelete className='cursor-pointer text-sm md:text-base' />
//               <IoKey className='cursor-pointer text-sm md:text-base' />
//             </div>
//           )}
//         />

//         <Column
//           title="Active"
//           dataIndex="active"
//           key="active"
//           render={(active) => (
//             <Button
//               size="small"
//               type={active === 'Yes' ? 'primary' : 'default'}
//               danger={active === 'No'}
//               className="text-xs md:text-sm"
//             >
//               {active}
//             </Button>
//           )}
//         />

//         <Column title="User Type" dataIndex="usertype" key="usertype" ellipsis sorter={(a, b) => a.usertype.localeCompare(b.usertype)} />
//         <Column title="User Name" dataIndex="firstName" key="firstName" ellipsis sorter={(a, b) => a.firstName.localeCompare(b.firstName)} />
//         <Column title="Client Name" dataIndex="lastName" key="lastName" ellipsis sorter={(a, b) => a.lastName.localeCompare(b.lastName)} />
//         <Column title="Role Name" dataIndex="rolename" key="rolename" ellipsis sorter={(a, b) => a.rolename.localeCompare(b.rolename)} />
//         <Column title="Email" dataIndex="emailid" key="emailid" ellipsis sorter={(a, b) => a.emailid.localeCompare(b.emailid)} />
//         <Column title="Phone Num" dataIndex='phonenum' key='phonenum' ellipsis sorter={(a, b) => a.phonenum.localeCompare(b.phonenum)} />
//         <Column title="Address" dataIndex="address" key="address" ellipsis sorter={(a, b) => a.address.localeCompare(b.address)} />
//       </ColumnGroup>
//     </Table>
//   </div>
// );

// export default Tablecom;







