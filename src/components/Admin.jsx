import React from "react"
import { Link } from "react-router-dom"

const Admin = () => {
	return (
		<section
			className="min-vh-100 d-flex align-items-center justify-content-center"
			style={{
				background: "linear-gradient(to right, #f2f2f2, #e0eafc, #cfdef3)",
			}}>
			<div className="card shadow-lg rounded-4 p-4" style={{ maxWidth: "500px", width: "100%" }}>
				<div className="card-body text-center">
					<h2 className="card-title mb-3 text-primary fw-bold">Admin Dashboard</h2>
					<p className="text-muted mb-4">Welcome to the admin home page</p>
					<hr />
					<nav className="nav flex-column gap-3 mt-4">
						<Link to="/create-quiz" className="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2">
							<i className="bi bi-plus-circle-fill"></i> Create a New Quiz
						</Link>
						<Link to="/all-quizzes" className="btn btn-outline-secondary d-flex align-items-center justify-content-center gap-2">
							<i className="bi bi-pencil-square"></i> Manage Existing Quizzes
						</Link>
					</nav>
				</div>
			</div>
		</section>
	)
}

export default Admin
