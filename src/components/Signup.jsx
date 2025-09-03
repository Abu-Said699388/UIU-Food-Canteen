import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaGithub } from 'react-icons/fa';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Login from '../components/Login';

const Signup = () => {
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
            email: '',
            password: ''
        },
        validationSchema: Yup.object().shape({
            email: Yup.string().email('Invalid email').required('Required'),
            password: Yup.string().min(6, "Password is required with a minimum of 6 characters").required('Required'),
        }),
        onSubmit: (values, { resetForm }) => {
            console.log(values);
        },
    });

    const emailError = formik.touched.email && formik.errors.email && (<span className='text-gray-900'>{formik.errors.email}</span>);
    const passwordError = formik.touched.password && formik.errors.password && (<span className='text-gray-900'>{formik.errors.password}</span>);

    return (
        <div className='h-[100vh] flex flex-col-reverse justify-center items-center'>
            <Link to="/" className="btn btn-circle top-1 right-1 relative">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12" />
                </svg>
            </Link>
            <div className="modal-box flex flex-col justify-center">
            <div className="mb-6">
                    <a href="/">
                        <img
                            src="../../public/image/logo.png"
                            alt="logo"
                            className="rounded-full border border-red-500"
                            style={{ margin: '1.5rem auto', maxWidth: '150px', maxHeight: '150px', width: '100%',marginTop:'70px', height: 'auto' }}
                        />
                    </a>
                </div>
                <form onSubmit={formik.handleSubmit} method="dialog">
                    <h3 className="font-bold text-lg">Create an account</h3>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Email</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="email"
                            className="input input-bordered"
                            value={formik.values.email}
                            autoComplete="email"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {emailError}
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="password"
                            className="input input-bordered"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {passwordError}
                    </div>

                    <div className="form-control mt-6">
                        <button
                            type="submit"
                            value="Signin"
                            className="btn btn-primary text-white"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="loading loading-spinner text-primary"></span>
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </div>

                   
                </form>
                <p className="text-[18px] text-center my-2">
                        Already have an account? <button
                            type="button"
                            onClick={() => document.getElementById('my_modal_3').showModal()}
                            className="underline ml-1 text-red">Login</button>
                    </p>

                <div className="flex justify-center items-center gap-2 mt-4">
                    <button className="btn btn-circle">
                        <FcGoogle />
                    </button>
                    <button className="btn btn-circle">
                        <FaFacebookF />
                    </button>
                    <button className="btn btn-circle">
                        <FaGithub />
                    </button>
                </div>
            </div>

            <Login />
        </div>
    );
}

export default Signup;
