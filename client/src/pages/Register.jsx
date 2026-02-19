import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Calendar, MapPin, Camera, ArrowLeft } from 'lucide-react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
   name: '', dob: '', gender: '', email: '', 
    mobile: '', phone: '', state: '', city: '', 
    hobbies: []});
  const [agreed,setAgreed]=useState(false);
  const [image, setImage] = useState(null);
  const location=useLocation()
  useEffect(() => {
  if(id && location.state?.user){
    setFormData(location.state.user);
  }
  }, [id,location.state])
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleHobbyChange = (e) => {
    const { value, checked } = e.target;
    let updatedHobbies = [...formData.hobbies];
    if (checked) updatedHobbies.push(value);
    else updatedHobbies = updatedHobbies.filter(h => h !== value);
    setFormData({ ...formData, hobbies: updatedHobbies });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
   const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'hobbies') {
        data.append(key, JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    });
    if (image) data.append('image', image);

    try {
      const config = { headers: { 'Content-Type': 'multipart/form-data' } };
      if (id) {
        await axios.put(`http://localhost:4000/api/user/update/${id}`, data, config);
        alert("Update Successful!");
      } else {
        await axios.post('http://localhost:4000/api/user/create', data, config);
        alert("Registration Successful!");
      }
      navigate('/list');
    } catch (err) {
      alert("Error saving data");
    }
  };
  const isFormValid = formData.name&& formData.email && formData.gender &&formData.dob &&(formData.mobile ||formData.phone) &&formData.state
   &&  formData.city
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
                <div className='absolute top-6 left-8'>
              <button onClick={()=>navigate('/')} className='flex items-center gap-2.5  ml-6 px-4 py-2 bg-slate-100 border rounded-xl border-slate-200 rounde -lg shadow-sm 
               text-slate-600 hover:text-blue-600 hover:border-blue-400 transition-all group font-medium:'>
               <ArrowLeft className='w-5 h-6 -mr-2 '/> Back to Home
              </button>
              </div>
         <div className="max-w-4xl mx-auto mt-5 bg-white shadow-xl rounded-2xl overflow-hidden border">
        <div className="bg-blue-200 p-6 text-center text-white flex justify-between items-center">
          <button onClick={() => navigate('/list')} className="p-2 hover:bg-blue-500 rounded-lg"><ArrowLeft /></button>
          <h1 className="text-2xl font-bold">{id ? "Edit User" : "User Registration"}</h1>
          <div className="w-10"></div>
        </div>
         <form className="p-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center text-sm font-semibold mb-2"><User className="w-4 h-4 mr-2 text-blue-500" /> Name*</label>
              <input type="text" name="name" maxLength={25} value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="flex items-center text-sm font-semibold mb-2"><Calendar className="w-4 h-4 mr-2 text-blue-500" /> DOB*</label>
              <input type="date" name="dob" value={formData.dob} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Gender*</label>
              <div className="flex space-x-4 p-2">
                {['Male', 'Female', 'Other'].map(g => (
                  <label key={g} className="flex items-center cursor-pointer">
                    <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={handleChange} className="mr-2" /> {g}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="flex items-center text-sm font-semibold mb-2"><Mail className="w-4 h-4 mr-2 text-blue-500" /> Email*</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg outline-none" />
            </div>
            <div className="col-span-2 grid grid-cols-2 gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div>
                <label className="text-xs font-bold text-blue-800">Mobile</label>
                <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} className="w-full p-2 border rounded mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-blue-800">Phone</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded mt-1" />
              </div>
            </div>
            <div>
              <label className="flex items-center text-sm font-semibold mb-2"><MapPin className="w-4 h-4 mr-2 text-blue-500" /> State*</label>
              <select name="state" value={formData.state} onChange={handleChange} required className="w-full p-2 border rounded-lg">
                <option value="">Select State</option>
                <option value="Delhi">Delhi</option>
                <option value="UP">UP</option>
                <option value="MP">MP</option>
                <option value="rajsthan">Rajsthan</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">City*</label>
              <select name="city" value={formData.city} onChange={handleChange} required className="w-full p-2 border rounded-lg">
                <option value="">Select City</option>
                {formData.state === 'Delhi' && <><option value="New Delhi">New Delhi</option><option value="Rohini">Rohini</option></>}
                {formData.state === 'UP' && <><option value="Noida">Noida</option><option value="Lucknow">Lucknow</option></>}
                 {formData.state === 'MP' && <><option value="Indore">Indore</option><option value="Bhopal">Bhopal</option>
                 <option value="Gwalior">Gwalior</option> </>  }
                {formData.state === "rajsthan" && <><option value="Jaipur">Jaipur</option><option value="Udaipur">Udaipur</option></>}


            </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-semibold mb-2">Hobbies</label>
              <div className="flex gap-6 p-2 bg-slate-50 rounded-lg">
                {['Chess', 'Cricket', 'Football','Coding','Travelling','Reading'].map(h => (
                  <label key={h} className="flex items-center cursor-pointer">
                    <input type="checkbox" value={h} checked={formData.hobbies.includes(h)} onChange={handleHobbyChange} className="mr-2" /> {h}
                  </label>
                ))}
              </div>
            </div>
            <div className="col-span-2">
              <label className="flex items-center text-sm font-semibold mb-2">
                <Camera className="w-4 h-4 mr-2 text-blue-500" /> Upload image</label>
              <input type="file" onChange={handleFileChange} accept="image/" className="w-full p-9
               border border-dashed rounded-lg bg-slate-100" />
            </div>
          </div>
          <div className='flex items-center font-semibold mb-3 gap-5'> 
            <input type='checkbox' checked={agreed} onChange={(e)=>setAgreed(e.target.checked)}disabled={!isFormValid}/>
            <span className='text-blue-600'> I agree to Terms & conditions</span>
          </div>

          <button type="submit" className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg">
            {id ? "Save Changes" : "Register Now"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;