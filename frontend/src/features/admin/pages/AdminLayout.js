import { Outlet } from "react-router-dom"
import { AdminSidebar } from "../components/Sidebar"
import { Col, Row } from "react-bootstrap"

export const AdminLayout = () => {
    return (
        <Row className="w-100">
            <Col xs="auto" style={{ position: "sticky", top: 0, height: "100vh" }}>
                <AdminSidebar />
            </Col>
            <Col>
                <div style={{ padding: "32px" }}>
                    <Outlet />
                </div>
            </Col>
        </Row>
    )
}