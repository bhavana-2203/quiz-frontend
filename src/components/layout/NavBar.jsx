import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
	return (
		<nav
			className="navbar navbar-expand-lg py-3 px-4 shadow-sm sticky-top"
			style={{
				background: "linear-gradient(90deg, #fff8ecff, #e0dfa0ff)",
				borderBottom: "1px solid #ddd",
				transition: "background-color 0.5s ease"
			}}
		>
			<div className="container-fluid">
				<NavLink className="navbar-brand fs-4 fw-bold text-primary" to="/">
					🎓 Online Quiz App
				</NavLink>

				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarNav"
					aria-controls="navbarNav"
					aria-expanded="false"
					aria-label="Toggle navigation"
				>
					<span className="navbar-toggler-icon"></span>
				</button>

				<div className="collapse navbar-collapse" id="navbarNav">
					<ul className="navbar-nav ms-auto gap-3 align-items-center">
						<li className="nav-item">
							<NavLink
								to="/admin"
								className={({ isActive }) =>
									`nav-link px-3 py-2 rounded-pill fw-semibold ${
										isActive ? "bg-primary text-white shadow-sm" : "text-dark"
									}`
								}
								style={{
									backgroundColor: "#e1e1d3ff",
									transition: "all 0.4s ease-in-out"
								}}
								onMouseEnter={(e) =>
									(e.currentTarget.style.backgroundColor = "#c5dbe3")
								}
								onMouseLeave={(e) =>
									(e.currentTarget.style.backgroundColor = "#e0ecf1")
								}
							>
								Admin
							</NavLink>
						</li>

						<li className="nav-item">
							<NavLink
								to="/quiz-stepper"
								className={({ isActive }) =>
									`nav-link px-3 py-2 rounded-pill fw-semibold ${
										isActive ? "bg-success text-white shadow-sm" : "text-dark"
									}`
								}
								style={{
									backgroundColor: "#83ca89ff",
									transition: "all 0.4s ease-in-out"
								}}
								onMouseEnter={(e) =>
									(e.currentTarget.style.backgroundColor = "#bce3c8")
								}
								onMouseLeave={(e) =>
									(e.currentTarget.style.backgroundColor = "#dff5e1")
								}
							>
								Take Quiz
							</NavLink>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
