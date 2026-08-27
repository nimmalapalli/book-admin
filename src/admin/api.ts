import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'https://book-backend-hbkh.onrender.com/api'});
api.interceptors.request.use(config=>{const token=localStorage.getItem('admin_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config});
export const adminApi={
 login:(email:string,password:string)=>api.post('/auth/login',{email,password}).then(r=>r.data),
 dashboard:()=>api.get('/admin/dashboard').then(r=>r.data),
 stats:()=>api.get('/admin/stats').then(r=>r.data),
 analytics:()=>api.get('/admin/analytics').then(r=>r.data),
 list:(resource:string)=>api.get(`/admin/${resource}`).then(r=>r.data),
 create:(resource:string,data:any)=>api.post(`/admin/${resource}`,data).then(r=>r.data),
 update:(resource:string,id:string,data:any)=>api.put(`/admin/${resource}/${id}`,data).then(r=>r.data),
 remove:(resource:string,id:string)=>api.delete(`/admin/${resource}/${id}`).then(r=>r.data)
};
