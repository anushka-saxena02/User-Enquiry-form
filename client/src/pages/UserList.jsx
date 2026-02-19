import React, { useState, useEffect } from 'react';
import { Search, Phone, Calendar, MapPin, ChevronLeft, ChevronRight, ExternalLink, ArrowLeft, Trash2, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UserList = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]); 
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const fetchAllUsers = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:4000/api/user/all');
            const result = await response.json();
            if (result.success) {
                setUsers(result.data);
            }
        } catch (err) {
            console.error("Fetch error:", err);
        } finally {
            setLoading(false);
        }
    };
    const handleSearch = async (query) => {
        setSearch(query);
        try {
            const response = await fetch(`http://localhost:4000/api/user/read?search=${query}`);
            const result = await response.json();
            if (result.success) {
                setUsers(result.users); 
            }
        } catch (err) {
            console.error("Search error:", err);
        }
    }
    const deleteUser = async (id) => {
        if (window.confirm("Are you to delete user data?")) {
            try {
                const response = await fetch(`http://localhost:4000/api/user/delete/${id}`, {
                    method: 'DELETE'
                });
                const result = await response.json();
                if (result.success) {
                    alert("User deleted!");
                    fetchAllUsers();
                }
            } catch (err) {
                alert("User data is not delete some error");
            }
        }
    };

    useEffect(() => {
        fetchAllUsers();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-4">
            <div className="max-w-6xl mx-auto">
          <div className='absolute top-6 left-8'>
         <button onClick={()=>navigate('/')} className='flex items-center gap-2.5  ml-6 px-4 py-2 bg-slate-100 border rounded-xl border-slate-200 rounde -lg shadow-sm 
         text-slate-600 hover:text-blue-600 hover:border-blue-400 transition-all group font-medium:'>
            <ArrowLeft className='w-5 h-6 -mr-2 '/> Back to Home
             </button>
          </div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 mt-12">
        <div>
       <h1 className="text-2xl font-bold text-slate-800">Registered Users</h1>
         </div>
          <div className="relative">
             <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search by name or email" value={search} onChange={(e) => handleSearch(e.target.value)}
         className="pl-10 pr-4 py-2.5 w-full md:w-80 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
         <table className="w-full text-left">
        <thead className="bg-slate-50 border-b">
   <tr>
     <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">User Info</th>
     <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Contact</th>
     <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Location</th>
         <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Actions</th>
             </tr>
             </thead>
             <tbody className="divide-y divide-slate-100">
            {loading ? (
            <tr><td colSpan="4" className="text-center py-10">Loading users...</td></tr>
                ) : (
            users.map((user) => (
         <tr key={user._id} className="hover:bg-blue-50/30 transition-colors">
        <td className="px-6 py-4">
        <div className="font-semibold text-blue-600">{user.name}</div>
     <div className="text-xs text-slate-400">{user.email}</div>
    </td>
    
   <td className="px-6 py-4 text-sm text-slate-600">
  <div className="flex items-center"><Phone className="w-3 h-3 mr-2" /> {user.mobile || user.phone}</div>
   </td>
    <td className="px-6 py-4 text-sm text-slate-600">
    <div className="flex items-center">
    <MapPin className="w-3 h-3 mr-2" /> {user.city}, {user.state}</div>
    </td>
   <td className="px-6 py-4 flex gap-4">
   <button onClick={() => navigate(`/update/${user._id}`,{state:{user}})}
    className="text-blue-500 hover:text-blue-700">
    <Edit className="w-5 h-5" /></button>
    <button  onClick={() => deleteUser(user._id)}className="text-red-400 hover:text-red-600">
    <Trash2 className="w-5 h-5" />
    </button>
    </td>
     </tr>
     ))
     )}
    </tbody>
    </table>
    </div>
            </div>
        </div>
    );
};

export default UserList;