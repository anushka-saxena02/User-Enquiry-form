import React from 'react';
import { UserPlus, ClipboardList, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full text-center">
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            User Management <span className="text-blue-600">Portal</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Welcome to the machine test application. Efficiently manage user registrations and view comprehensive listings in one place.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/register" className="group">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-transparent hover:border-blue-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-left h-full">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <UserPlus className="w-8 h-8 text-blue-600 group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Register User</h3>
              <p className="text-slate-500 mb-6">Create new Resgistration.</p>
              <div className="flex items-center text-blue-600 font-semibold">
                Get Started <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </Link>
          <Link to="/list" className="group">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-transparent hover:border-indigo-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-left h-full">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                <ClipboardList className="w-8 h-8 text-indigo-600 group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">View Listings</h3>
              <p className="text-slate-500 mb-6">Access the data in registered list.</p>
              <div className="flex items-center text-indigo-600 font-semibold">
                View Rigistered List <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </Link>

        </div>
        <div className="mt-16 pt-8 border-t border-slate-200 flex justify-center gap-8 text-sm text-slate-400">
          <span>PC No: ________</span>
          <span>Date: {new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

export default Home;