import React from 'react'
import './card.css'
const Card = () => {
  const users = [
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682089892133-556bde898f2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3R1ZGVudCUyMGluZGlhbnxlbnwwfHwwfHx8MA%3D%3D',
    username: 'Aarav Sharma',
    rollNumber: '01',
    isPresent: true,
    message: 'Good performance',
    marks: '85',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1604177091072-b7b677a077f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3R1ZGVudCUyMGluZGlhbnxlbnwwfHwwfHx8MA%3D%3D',
    username: 'Vivaan Verma',
    rollNumber: '02',
    isPresent: true,
    message: 'Excellent work',
    marks: '92',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682091992663-2e4f4a5534ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c3R1ZGVudCUyMGluZGlhbnxlbnwwfHwwfHx8MA%3D%3D',
    username: 'Aditya Singh',
    rollNumber: '03',
    isPresent: false,
    message: 'Medical Reason',
    marks: '10',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1623053434665-14bad82cc46a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Arjun Mehta',
    rollNumber: '04',
    isPresent: true,
    message: 'Needs improvement',
    marks: '68',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661481422770-29567015ece6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Priyanshi Gupta',
    rollNumber: '05',
    isPresent: true,
    message: 'Very active in class',
    marks: '88',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1667655861998-46fe4c29a4cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Ishaan Patel',
    rollNumber: '06',
    isPresent: true,
    message: 'Average performance',
    marks: '74',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682092630667-c7193ed339dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Krishna Reddy',
    rollNumber: '07',
    isPresent: true,
    message: 'Well done',
    marks: '81',
  },
  {
    imageUrl: 'https://media.istockphoto.com/id/1369754239/photo/university-student-in-white-background-stock-photo.webp?a=1&b=1&s=612x612&w=0&k=20&c=IxvZDMr1j1S4ZoSri3hsLfPVaTnzRRcMVpExl_aN4qs=',
    username: 'Surbhi Sinha',
    rollNumber: '08',
    isPresent: false,
    message: 'Above Average',
    marks: '72',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682089877310-b2308b0dc719?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Rohan Das',
    rollNumber: '09',
    isPresent: true,
    message: 'Below Average',
    marks: '57',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1625742639599-74e9829d5d27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzZ8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Vashnavi',
    rollNumber: '10',
    isPresent: true,
    message: 'Outstanding',
    marks: '95',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1762504677379-aae41488e3c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Loren Bell',
    rollNumber: '11',
    isPresent: true,
    message: 'Improving but not good',
    marks: '49',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1514178494750-80c2ed3def1e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Harsh Yadav',
    rollNumber: '12',
    isPresent: true,
    message: 'Good understanding',
    marks: '79',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1622100685582-d8542910e078?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Atharv Mishra',
    rollNumber: '13',
    isPresent: true,
    message: 'Very good',
    marks: '87',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1637589381587-f8f416046fb4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Ayesha Firdosh',
    rollNumber: '14',
    isPresent: true,
    message: 'Needs more practice',
    marks: '69',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1653666866518-d01fabfa94c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzh8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Kabir Nair',
    rollNumber: '15',
    isPresent: false,
    message: 'Family function',
    marks: '38',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661746221193-41ac87823422?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Yash Thakur',
    rollNumber: '16',
    isPresent: true,
    message: 'Good participation',
    marks: '82',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1770404787671-e2f5e9a6310b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODl8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Madhu Singh',
    rollNumber: '17',
    isPresent: true,
    message: 'Excellent presentation',
    marks: '90',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1723773641455-4ba4dae332e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fHN0dWRlbnQlMjBpbmRpYW58ZW58MHx8MHx8fDA%3D',
    username: 'Om Prakash',
    rollNumber: '18',
    isPresent: true,
    message: 'Satisfactory',
    marks: '73',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682089810582-f7b200217b67?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA4fHxzdHVkZW50JTIwaW5kaWFufGVufDB8fDB8fHww',
    username: 'Ritika Choudhary',
    rollNumber: '19',
    isPresent: true,
    message: 'Great improvement',
    marks: '86',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1661773541603-8d1e628e64c0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI5fHxzdHVkZW50JTIwaW5kaWFufGVufDB8fDB8fHww',
    username: 'Aryan Sharma',
    rollNumber: '20',
    isPresent: true,
    message: 'Very attentive',
    marks: '84',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1761125135317-d0f0d2613884?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMxfHxzdHVkZW50JTIwaW5kaWFufGVufDB8fDB8fHww',
    username: 'Pratika Agrawal',
    rollNumber: '21',
    isPresent: true,
    message: 'Excellent coding skills',
    marks: '93',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1632507273499-df468b359d7d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMzfHxzdHVkZW50JTIwaW5kaWFufGVufDB8fDB8fHww',
    username: 'Tanishq Agarwal',
    rollNumber: '22',
    isPresent: true,
    message: 'Good effort',
    marks: '78',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1729101143891-a8fed18023f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQxfHxzdHVkZW50JTIwaW5kaWFufGVufDB8fDB8fHww',
    username: 'Roohi Chaawala',
    rollNumber: '23',
    isPresent: true,
    message: 'Keep it up',
    marks: '80',
  }
];
  return (
    <>
      <h1>Student Card</h1>
      {
        <div className="container">
          {
            users.map((user)=>(
          <div className="userCard">
            <img src={user.imageUrl} alt="" />
            <h2 className='studentname'>{user.username}</h2>
            <h2>Roll Number:{user.rollNumber}</h2>
            <h2>Marks:{user.marks}</h2>
            <h2>{user.message}</h2>
            <button disabled={user.marks>60}>Phone </button>
          </div>
        ))
        }  
        </div>
      }
    </>
  )
}

export default Card
