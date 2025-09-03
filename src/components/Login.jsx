import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
    const closeModal = () => {
        document.getElementById('my_modal_3').close();
    };

    return (
        <div>
            {/* You can open the modal using document.getElementById('my_modal_3').showModal() method */}

            <dialog id="my_modal_3" className="modal">
                <div className="modal-box relative right-2">
                    <form className="p-2">
                        <button type="button" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={closeModal}>✕</button>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" placeholder="email" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input type="password" placeholder="password" className="input input-bordered" required />
                            <label className="label">
                                <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                            </label>
                        </div>
                        <div className="form-control mt-6">
                            <button type="submit" className="btn btn-primary">Login</button>
                        </div>
                    </form>
                    <p className="text-sm text-center my-2">
                        Don't have any account? <Link to="/signup" className="underline ml-1 text-red">Signup now!</Link>
                    </p>
                </div>
            </dialog>
        </div>
    )
}

export default Login
