import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from "react-router-dom";
import Logo from '../assets/download.png';
import { BsListColumns } from "react-icons/bs";
import { AiFillFileExcel } from "react-icons/ai";
import Table from './Tablecom';
import { CiSquarePlus } from "react-icons/ci";
import { MdKeyboardArrowRight, MdOutlineZoomOutMap } from "react-icons/md";
import { FaFileAlt } from "react-icons/fa";
import { HiMenuAlt2 } from "react-icons/hi";
import Filtercom from './Filtercom';
import { IoMdLock, IoIosLogOut } from "react-icons/io";
import { Tooltip, Layout, Menu, theme } from 'antd';
// import { IoMenu } from "react-icons/io5";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";


import {
    DesktopOutlined,
    FileOutlined,
    PieChartOutlined,
    TeamOutlined,
    UserOutlined,
} from '@ant-design/icons';

import AddUser from './AddUser';

const { Header, Content, Footer, Sider } = Layout;

function getItem(label, key, icon, children) {
    return { key, icon, children, label };
}

const items = [
    getItem('Dashboard', '1', <PieChartOutlined />),
    getItem('Chanel Insight', '2', <DesktopOutlined />),
    getItem('Campaign Insight', '3', <DesktopOutlined />),
    getItem('System Master', '/dashboard', <UserOutlined />, [
        getItem('User', '/user'),
        getItem('Role', '4'),
    ]),
    getItem('Master', 'sub2', <TeamOutlined />, [
        getItem('Team 1', '6'),
        getItem('Team 2', '8'),
    ]),
    getItem('BoardCaster Sp', 'sub3', <TeamOutlined />, [
        getItem('Team 1', '6'),
        getItem('Team 2', '8'),
    ]),
    getItem('Viewership', '9', <FileOutlined />),
];

const Dashboard = () => {
    const navigater = useNavigate();
    const [collapsed, setCollapsed] = useState(true);
    const [isMobile, setIsMobile] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const { token } = theme.useToken();
    const [open, setOpen] = useState(false);

    // Detect mobile screen
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // For desktop: use toggle button only
    // For mobile: use toggle button only
    const shouldBeCollapsed = isMobile ? false : collapsed;

    const [filters, setFilters] = useState({
        userType: null,
        role: null,
    });


    const toggleSidebar = () => {
        if (isMobile) {
            setSidebarOpen(!sidebarOpen);
        } else {
            setCollapsed(!collapsed);
        }
    };

    // Get sidebar width for layout
    const getSidebarWidth = () => {
        if (isMobile) return 0;
        return shouldBeCollapsed ? 80 : 200;
    };

    return (
        <Layout style={{ minHeight: '100vh', overflow: 'hidden' }}>
            {/* BACKDROP for mobile */}
            {isMobile && sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 999,
                    }}
                />
            )}

            {/* SIDEBAR */}
            <Sider
                collapsed={shouldBeCollapsed}
                trigger={null}
                width={200}
                collapsedWidth={isMobile ? 0 : 80}
                style={{
                    position: 'fixed',
                    height: '100vh',
                    left: isMobile ? (sidebarOpen ? 0 : -200) : 0,
                    top: 0,
                    bottom: 0,
                    zIndex: 1000,
                    transition: 'left 0.3s ease',
                }}
            >
                <div className="h-full flex flex-col">
                    {/* Logo Section */}
                    {/* Logo Section with Toggle */}
                    <div className="pt-3 pb-6 text-center relative">
                        <div className="relative">
                            <img
                                src={Logo}
                                className={`mx-auto rounded-full transition-all ${shouldBeCollapsed ? 'w-10 h-10' : 'w-20 h-20'}`}
                                alt="Logo"
                            />
                            {/* Toggle Button on Image */}
                            {!isMobile && (
                                <button
                                    onClick={toggleSidebar}
                                    className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 rounded-full p-1 shadow-md transition-colors"
                                    style={{
                                        border: '1px solid #d9d9d9', 
                                        width: '24px',
                                        height: '24px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                    title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                                >
                                    {shouldBeCollapsed ? (
                                        <IoIosArrowForward />
                                    ) : (
                                        <IoIosArrowBack />
                                    )}
                                </button>
                            )}
                        </div>
                        {!shouldBeCollapsed && (
                            <h1 className="text-white mt-2 text-sm font-medium">INDIRONICS</h1>
                        )}
                    </div>

                    <Menu
                        theme="dark"
                        mode="inline"
                        items={items}
                        onClick={(e) => {
                            navigater(e.keyPath.reverse().join(""));
                            if (isMobile) setSidebarOpen(false);
                        }}
                        style={{ flex: 1 }}
                    />

                    <div className="text-white border-t py-1 px-3 flex justify-center items-center gap-2">
                        <img src={Logo} className="w-8 h-8 rounded-full" alt="Admin" />
                        {!shouldBeCollapsed && <span className="text-sm">Admin</span>}
                    </div>
                </div>
            </Sider>

            {/* MAIN */}
            <Layout
                style={{
                    marginLeft: getSidebarWidth(),
                    transition: 'margin-left 0.3s',
                    overflow: 'hidden',
                }}
            >
                {/* HEADER */}
                <Header
                    className="flex justify-between items-center"
                    style={{ padding: '0 12px', background: token.colorBgContainer }}
                >
                    <div className="flex items-center gap-3">
                        {/* Desktop Toggle Button - Before Welcome Title */}

                        {/* Mobile Menu Button */}
                        {isMobile && !sidebarOpen && (
                            <button
                                onClick={toggleSidebar}
                                style={{
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer',
                                    padding: '4px',
                                    display: 'flex',
                                    alignItems: 'center',
                                }}
                            >
                                <HiMenuAlt2 size={24} />
                            </button>
                        )}

                        <h1 className="text-sm p-2 sm:text-lg truncate">
                            Welcome, Bhargav
                        </h1>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <Tooltip title="Zoom">
                            <MdOutlineZoomOutMap size={18} className="cursor-pointer" />
                        </Tooltip>

                        <Tooltip title="Lock">
                            <IoMdLock
                                size={18}
                                className="cursor-pointer"
                                onClick={() => navigater("/login")}
                            />
                        </Tooltip>

                        <Tooltip title="Logout">
                            <IoIosLogOut
                                size={18}
                                color="red"
                                className="cursor-pointer"
                                onClick={() => navigater("/login")}
                            />
                        </Tooltip>
                    </div>
                </Header>

                {/* CONTENT */}
                <Content className="p-2 flex flex-col" style={{
                    height: 'calc(100vh - 64px - 40px)',
                    overflow: 'hidden',
                }}>
                    {/* Breadcrumb and Filters */}
                    <div className="flex flex-col lg:flex-row justify-between gap-4 mb-3 px-3">
                        {/* LEFT: Breadcrumb + Tags */}
                        <div className="flex flex-col gap-2">
                            {/* Breadcrumb */}
                            <div className="flex flex-wrap items-center gap-2">
                                <FaFileAlt size={13} />
                                <span className="text-[16px]">System Master</span>
                                <MdKeyboardArrowRight size={18} />
                                <span className="text-[16px]">User</span>
                            </div>

                            {/* Tags */}
                            <div className="flex h-7 gap-2">
                                <div className="py-1 px-3 border border-gray-400 rounded-full bg-white flex items-center gap-1">
                                    <span className="text-sm hidden sm:block">User Type :</span>
                                    <span className="text-blue-600">Internal</span>
                                    <button className="ml-1 cursor-pointer">×</button>
                                </div>

                                <div className="py-1 px-3 border border-gray-400 rounded-full bg-white flex items-center gap-1">
                                    <span className="text-sm hidden sm:block">Role Name :</span>
                                    <span className="text-blue-600">Admin</span>
                                    <button className="ml-1 cursor-pointer">×</button>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: ACTION BUTTONS */}
                        <div className="flex flex-wrap gap-2 justify-start lg:justify-end h-4">
                            <button className="bg-blue-600 text-white px-3 py-1 rounded-full flex items-center gap-2 hover:bg-blue-800 transition">
                                <BsListColumns />
                                <span className="hidden sm:block cursor-pointer">Columns</span>
                            </button>

                            <Filtercom setFilters={setFilters} />


                            <button className="bg-blue-600 text-white px-3 py-1 rounded-full flex items-center gap-2 hover:bg-blue-800 transition">
                                <AiFillFileExcel />
                                <span className="hidden sm:block cursor-pointer">Excel</span>
                            </button>

                            <button
                                className="bg-blue-600 cursor-pointer text-white px-3 py-1 rounded-full flex items-center gap-2 hover:bg-blue-800 transition"
                                onClick={() => setOpen(true)}
                            >
                                <CiSquarePlus />
                                <span className="hidden sm:block">Add User</span>
                            </button>
                        </div>
                    </div>

                    {/* Table Container */}
                    <div
                        className="bg-white flex-1 p-4 h-auto max-h-[64vh] lg:max-h-[68vh] xl:max-h-[72vh] rounded-lg"
                        style={{
                            overflow: 'hidden',
                        }}
                    >
                        <Routes>
                            <Route path="home" element={<h1>Home page</h1>} />
                            <Route path="user" element={<Table filters={filters} />} />
                            <Route path="*" element={<h1>Page not found!</h1>} />
                        </Routes>
                    </div>

                    {/* Add User Modal */}
                    <AddUser open={open} setOpen={setOpen} />
                </Content>

                {/* FOOTER */}
                <Footer
                    style={{
                        position: 'fixed',
                        bottom: 0,
                        left: getSidebarWidth(),
                        right: 0,
                        height: '40px',
                        background: '#fff',
                        textAlign: 'center',
                        padding: '6px 16px',
                        fontSize: '12px',
                        lineHeight: '28px',
                        color: '#555',
                        borderTop: '1px solid #eaeaea',
                        transition: 'left 0.3s ease',
                        zIndex: 999
                    }}
                >
                    CopyRight © {new Date().getFullYear()} Indironics
                </Footer>
            </Layout>
        </Layout>
    );
};

export default Dashboard;



// Static slidebar //

//    import React, { useState } from 'react';
//     import { Routes, Route, Link, useNavigate } from "react-router-dom"
//     import Logo from '../assets/download.png'
//     import { BsListColumns } from "react-icons/bs";
//     import { AiFillFileExcel } from "react-icons/ai";
//     import Table from './Tablecom';
//     import { FaFilter } from "react-icons/fa";
//     import { CiSquarePlus } from "react-icons/ci";
//     import { MdKeyboardArrowRight } from "react-icons/md";
//     import { FaFileAlt } from "react-icons/fa";
//     import Filtercom from './Filtercom';
//     import { MdOutlineZoomOutMap } from "react-icons/md";
//     import { IoMdLock } from "react-icons/io";


//     import { IoIosLogOut } from "react-icons/io";
//     import { Tooltip } from "antd";


//     import {
//         DesktopOutlined,
//         FileOutlined,
//         PieChartOutlined,
//         TeamOutlined,
//         UserOutlined,
//     } from '@ant-design/icons';

//     import { Breadcrumb, Layout, Menu, theme } from 'antd';
//     import AddUser from './AddUser';

//     const { Header, Content, Footer, Sider } = Layout;

//     function getItem(label, key, icon, children) {
//         return {
//             key,
//             icon,
//             children,
//             label,
//         };
//     }
//     const items = [
//         getItem('Dashboard', '1', <PieChartOutlined />),
//         getItem('Chanel Insight', '2', <DesktopOutlined />),
//         getItem('Campaign Insight', '3', <DesktopOutlined />),

//         getItem('System Master', '/dashboard', <UserOutlined />, [
//             getItem('User', '/user'),
//             getItem('Role', '4'),
//         ]),
//         getItem('Master', 'sub2', <TeamOutlined />, [getItem('Team 1', '6'), getItem('Team 2', '8')]),
//         getItem('BoardCaster Sp', 'sub3', <TeamOutlined />, [getItem('Team 1', '6'), getItem('Team 2', '8')]),
//         getItem('Viwership', '9', <FileOutlined />),
//     ];



//     const Dashboard = () => {
//         const navigater = useNavigate();
//         const [collapsed, setCollapsed] = useState(false);
//         const {
//             token: { colorBgContainer, borderRadiusLG },
//         } = theme.useToken();
//         const [open, setOpen] = React.useState(false);
//         const [loading, setLoading] = React.useState(true);
//         const showLoading = () => {
//             setOpen(true);
//             setLoading(true);
//             // Simple loading mock. You should add cleanup logic in real world.
//             setTimeout(() => {
//                 setLoading(false);
//             }, 2000);
//         };


//         return (
//             <Layout style={{ minHeight: '100vh' }}>
//                 <Sider collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
//                     <div className="h-screen flex flex-col" >
//                         <div className="demo-logo-vertical" />
//                         <div className='pt-3 mb-2 border-b border-white cursor-pointer'>
//                             {collapsed ? <img src={Logo} className='w-15 h-15 rounded-full mx-auto' alt="" /> : <img src={Logo} className='w-25 h-25 rounded-full mx-auto' alt="" />}
//                             {!collapsed && <h1 className='text-white ml-15 py-1'>INDIRONICS</h1>}
//                         </div>
//                         <Menu theme="dark" defaultSelectedKeys={['1']} onClick={(value) => navigater(value.keyPath[1] + value.keyPath[0])} mode="inline" items={items} />
//                         <div className="text-white mt-auto border-t py-3 px-3">
//                             <div
//                                 className={`flex items-center gap-3 ${collapsed ? "justify-center" : "justify-start"
//                                     }`}
//                             >

//                                 <img
//                                     src={Logo}
//                                     alt="Admin"
//                                     className="w-8 h-8 rounded-full object-cover"
//                                 />

//                                 {!collapsed && (
//                                     <span className="text-sm font-medium whitespace-nowrap">
//                                         Admin
//                                     </span>
//                                 )}
//                             </div>
//                         </div>

//                     </div>
//                 </Sider>
//                 <Layout>

//                     <Header className='flex justify-between items-center' style={{ padding: 0, background: colorBgContainer }}>
//                         <div className="px-3 sm:px-5">
//                             <h1 className="text-base sm:text-lg md:text-xl flex-wrap truncate">Welcome Amit Sharma</h1>
//                         </div>
//                         {/* <div className='flex gap-2 mr-5 cursor-pointer'>
//                             <IoMdQrScanner size={25} />
//                             <CiLock size={25} onClick={()=>navigater("/login")} />
//                             <IoIosLogOut size={25} onClick={() => navigater("/login")} />
//                         </div> */}
//                         <div className="flex gap-3 mr-5">
//                             <Tooltip title="Zoom In" color={"blue"}>
//                                 <span className="cursor-pointer">
//                                     <MdOutlineZoomOutMap size={25} />
//                                 </span>
//                             </Tooltip>

//                             <Tooltip title="Lock Screen" color={"blue"}>
//                                 <span
//                                     className="cursor-pointer"
//                                     onClick={() => navigater("/login")}
//                                 >
//                                     <IoMdLock size={25} />
//                                 </span>
//                             </Tooltip>

//                             <Tooltip title="Logout" color={"blue"}>
//                                 <span
//                                     className="cursor-pointer"
//                                     onClick={() => navigater("/login")}
//                                 >
//                                     <IoIosLogOut size={25} color={"red"} />
//                                 </span>
//                             </Tooltip>
//                         </div>

//                     </Header>

//                     <Content className="p-2">
//                         {/* Breadcrumb and Filters */}
//                         <div className="flex flex-col lg:flex-row justify-between gap-4 mb-3 px-3">

//                             {/* LEFT: Breadcrumb + Tags */}
//                             <div className="flex flex-col gap-2">

//                                 {/* Breadcrumb */}
//                                 <div className="flex flex-wrap items-center gap-2">
//                                     <FaFileAlt size={13} />
//                                     <span className="text-[16px] font-bold">System Master</span>
//                                     <MdKeyboardArrowRight size={18} />
//                                     <span className="text-[16px] font-bold">User</span>
//                                 </div>

//                                 {/* Tags */}
//                                 <div className="flex flex-wrap gap-2">
//                                     <div className="py-1 px-3 border border-gray-400 rounded-full bg-white flex items-center gap-1">
//                                         <span className="text-sm">User Type :</span>
//                                         <span className="font-bold text-blue-600">Internal</span>
//                                         <button className="ml-1 cursor-pointer">×</button>
//                                     </div>

//                                     <div className="py-1 px-3 border border-gray-400 rounded-full bg-white flex items-center gap-1">
//                                         <span className="text-sm">Role Name :</span>
//                                         <span className="font-bold text-blue-600">Admin</span>
//                                         <button className="ml-1 cursor-pointer">×</button>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* RIGHT: ACTION BUTTONS */}
//                             <div className="flex flex-wrap gap-2 justify-start lg:justify-end h-4">

//                                 <button className="bg-blue-600 text-white px-3 py-1 rounded-full flex items-center gap-2 hover:bg-blue-800 transition">
//                                     <BsListColumns />
//                                     <span className="hidden sm:block cursor-pointer">Columns</span>
//                                 </button>

//                                 <Filtercom />

//                                 {/* <button className="bg-blue-600 text-white px-3 py-1 rounded-full flex items-center gap-2 hover:bg-blue-800 transition">
//                                     <FaFiltercom />
//                                     <span className="hidden sm:block cursor-pointer">Filter</span>
//                                 </button> */}

//                                 <button className="bg-blue-600 text-white px-3 py-1 rounded-full flex items-center gap-2 hover:bg-blue-800 transition">
//                                     <AiFillFileExcel />
//                                     <span className="hidden sm:block cursor-pointer">Excel</span>
//                                 </button>

//                                 <button
//                                     className="bg-blue-600 cursor-pointer text-white px-3 py-1 rounded-full flex items-center gap-2 hover:bg-blue-800 transition"
//                                     onClick={showLoading}
//                                 >
//                                     <CiSquarePlus />
//                                     <span className="hidden cursor-pointer sm:block">Add User</span>
//                                 </button>

//                             </div>
//                         </div>


//                         {/* Table Container */}
//                         <div
//                             className="bg-white p-4 rounded-lg overflow-auto"
//                             style={{
//                                 minHeight: 360,
//                                 height: '70vh',
//                                 background: colorBgContainer,
//                                 borderRadius: borderRadiusLG,
//                             }}
//                         >
//                             <Routes>
//                                 <Route path="home" element={<h1>Home page</h1>} />
//                                 <Route path="user" element={<Table />} />
//                                 <Route path="*" element={<h1>Page not found!</h1>} />
//                             </Routes>
//                         </div>

//                         {/* Add User Modal */}
//                         <AddUser
//                             open={open}
//                             setOpen={setOpen}
//                             loading={loading}
//                             setLoading={setLoading}
//                             showLoading={showLoading}
//                         />
//                     </Content>
//                     <Footer
//                         className="h-12 flex justify-center items-center"
//                         style={{
//                             // border: '1px solid black',
//                             textAlign: 'center',
//                             padding: '6px 16px',
//                             fontSize: '12px',
//                             lineHeight: '1.4',
//                             color: '#555',
//                             height: '20'
//                         }}
//                     >
//                         Copyright © {new Date().getFullYear()} Indironics
//                     </Footer>
//                 </Layout>
//             </Layout>
//         );
//     };
//     export default Dashboard;


