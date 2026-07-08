import axios from "axios";
import { useUserStore } from "./UserStore";

export const useService = () => {
    const user = useUserStore();
    const router = useRouter();

    const login = async (u,p) => {
        user.loadUser();
        try {
            const res = await axios.post('http://localhost:5000/api/login', {
                username: u,
                password: p
            })
                user.SetUser(res.data.data.token)
                alert(res.data.message)

                if(user.role === 'candidate') router.push('/candidate/')
                else if(user.role === 'judge') router.push('/judge/')
                else if(user.role === 'manager') router.push('/manager/')
        } catch (error) {
            alert(error.response?.data?.message || 'login fail')
            console.log(error);
        }
    }

    const logout = async () => {
        user.loadUser();
        try {
            await axios.post('http://localhost:5000/api/logout')
            router.push('/')
            user.logout()
        } catch (error) {
            console.error(error);
        }
    }

    const getConfig = async () => {
        user.loadUser();
        try {
            const res = await axios('http://localhost:5000/api/config')
        } catch (error) {
            console.error(error);
        }
    }

    const gettasks = async () => {
        user.loadUser();
        try {
            const res = await axios('http://localhost:5000/api/tasks', {
                headers: {
                    authorization: `Bearer ${user.token}`
                }
            });
            return res.data.data
        } catch (error) {
            console.error(error);
        }
    }

    const getMySubmission = async () => {
        user.loadUser();
        try {
            const res = await axios('http://localhost:5000/api/my-submission')
            return res.data.data
        } catch (error) {
            console.log('ยังไม่ส่งข้อมูล', error.message?.data?.message);
        }
    }

    const createSubmission = async (f,b) => {
        user.loadUser();
        try {
            const res = await axios.post('http://localhost:5000/api/my-submission', {
                frontend_url: f,
                backend_url: b
            },{
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            });
            alert(req.data.message)
            return true
        } catch (error) {
            alert(error.response?.data?.message || 'ส่งงานไม่สำเร็จ')
            return false
        }
    }

    const updateSubmission = async (f,b) => {
        user.loadUser();
        try {
            const res = await axios.put('http://localhost:5000/api/my-submission', {
                frontend_url: f,
                backend_url: b
            },{
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            });
            alert(req.data.message)
            return true
        } catch (error) {
            alert(error.response?.data?.message || 'อัพเดทงานไม่สำเร็จ')
            return false
        }
    }

    const getMyResult = async () => {
        user.loadUser();
        try {
            const res = await axios('http://localhost:5000/api/my-result')
            return res.data.data
        } catch (error) {
            console.error(error);
        }
    }

    const getCandidates = async () => {
        user.loadUser();
        try {
            const res = await axios('http://localhost:5000/api/candidates')
            return res.data.data
        } catch (error) {
            console.error(error);
        }
    }

    const getSubmission = async () => {
       user.loadUser();
       try {
            const res = await axios('http://localhost:5000/api/submissions')
            return res.data.data
       } catch (error) {
            console.error(error);
       } 
    }

    const StartSessions = async () => {
        user.loadUser();
        try {
            const res = await axios.put('http://localhost:5000/api/sessions/start')
            alert(res.data.message)
        } catch (error) {
            alert(error.response?.data?.message || 'error')
        }
    }

    const CloseSessions = async () => {
        user.loadUser();
        try {
            const res = await axios.put('http://localhost:5000/api/sessions/close')
            alert(res.data.message)
        } catch (error) {
            alert(error.response?.data?.message || 'error')
        }
    }

    const recheckSubmission = async (s_id) => {
        user.loadUser();
        try {
            const res = await axios.post(`http://localhost:5000/api/submissions/${s_id}/recheck`)
            alert(res.data.message)
        } catch (error) {
            alert(error.response?.data?.message || 'error')
        }
    }
    
    const confirmCandidate = async (c_id) => {
        user.loadUser();
        try {
            const res = await axios.post(`http://localhost:5000/api/submissions/${c_id}/recheck`)
            alert(res.data.message)
        } catch (error) {
            alert(error.response?.data?.message || 'error')
        }
    }

    const getSummary = async () => {
       user.loadUser();
       try {
            const res = await axios('http://localhost:5000/api/statistic/summary')
            return res.data.data
       } catch (error) {
            console.error(error);
       } 
    }

    const getRanking = async () => {
       user.loadUser();
       try {
            const res = await axios('http://localhost:5000/api/statistic/ranking')
            return res.data.data
       } catch (error) {
            console.error(error);
       } 
    }

    const getStatus = async () => {
       user.loadUser();
       try {
            const res = await axios('http://localhost:5000/api/statistic/status')
            return res.data.data
       } catch (error) {
            console.error(error);
       } 
    }

    const getReport = async () => {
       user.loadUser();
       try {
            const res = await axios('http://localhost:5000/api/report')
            return res.data.data
       } catch (error) {
            console.error(error);
       } 
    }

    return {
        login , logout , getConfig,

        gettasks, getMySubmission, createSubmission  , updateSubmission , getMyResult,

        getCandidates , getSubmission, StartSessions, CloseSessions, recheckSubmission, confirmCandidate,

        getSummary, getRanking , getStatus , getReport
    }
}