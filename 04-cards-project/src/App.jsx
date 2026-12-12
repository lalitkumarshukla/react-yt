import Card from './components/Card';

export const App = () => {

const jopOpening = [
  {
    brandLogo: "https://s.yimg.com/fz/api/res/1.2/490ptPxBtbnvmhLxtxfrhQ--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpbGw7aD00MTI7cHhvZmY9NTA7cHlvZmY9MTAwO3E9ODA7c3M9MTt3PTM4OA--/https://i.pinimg.com/736x/86/a0/9b/86a09b11e9aefb4e785b570a67a62bc1.jpg",
    companyName: "Meta",
    dayPosted: "1 day ago",
    post: "Software Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://up.yimg.com/ib/th/id/OIP.iv53usbiGBc2yJH6FrxJVAHaEo?pid=Api&rs=1&c=1&qlt=95&w=195&h=122",
    companyName: "Apple",
    dayPosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$80/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.dLl9UyA6y1GTydI-npnoygHaHv?r=0&pid=Api&h=220&P=0",
    companyName: "Amazon",
    dayPosted: "5 days ago",
    post: "Frontend Developer (FDE)",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.nFmxRohKXckqXMrh7uy3CgHaHa?r=0&pid=Api&h=220&P=0",
    companyName: "Netflix",
    dayPosted: "2 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Remote, India"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.HgH-NjiOdFOrkmwjsZCCfAHaHl?r=0&pid=Api&h=220&P=0",
    companyName: "Google",
    dayPosted: "4 days ago",
    post: "Machine Learning Specialist",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.my_-Q3hXPM4-J7FAMjOAGgHaHa?r=0&pid=Api&h=220&P=0",
    companyName: "Microsoft",
    dayPosted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.uI2jp3YvHR18LHqMlHEAYAHaEK?r=0&pid=Api&h=220&P=0",
    companyName: "NVIDIA",
    dayPosted: "1 day ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://up.yimg.com/ib/th/id/OIP.h2_v21br6Yc6K4KvydB0BAHaHa?pid=Api&rs=1&c=1&qlt=95&w=123&h=123",
    companyName: "Uber",
    dayPosted: "3 days ago",
    post: "Backend Software Engineer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.s2qnKGj8R9kTsbv6IANlEgHaIe?r=0&pid=Api&h=220&P=0",
    companyName: "Adobe",
    dayPosted: "2 days ago",
    post: "UI/UX & Frontend Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://up.yimg.com/ib/th/id/OIP.ZukmGkIOPDKXGBZHZNDlvAHaEK?pid=Api&rs=1&c=1&qlt=95&w=178&h=100",
    companyName: "Salesforce",
    dayPosted: "5 days ago",
    post: "Cloud Software Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Hyderabad, India"
  }
];


  return (
    <div className='parent'>
      {jopOpening.map(function (e , idx) {
        return <div key = {idx}>
          <Card company={e.companyName} post = {e.post} tag1={e.tag1} tag2={e.tag2} brandLogo={e.brandLogo} pay={e.pay} location={e.location}  dayPosted = {e. dayPosted}/>
        </div>
      })}

    </div>
  )
}
export default App