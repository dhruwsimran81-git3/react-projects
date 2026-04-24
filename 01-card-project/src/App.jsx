import Card from './components/Card'

const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$65/hour",
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hour",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "iOS Developer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$90/hour",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$110/hour",
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "data:image/webp;base64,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",
      companyName: "Google",
      datePosted: "1 week ago",
      post: "Cloud Solutions Architect",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$85/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://download.logo.wine/logo/Microsoft_Store/Microsoft_Store-Logo.wine.png",
      companyName: "Microsoft",
      datePosted: "4 weeks ago",
      post: "Data Scientist",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$75/hour",
      location: "Redmond, USA"
    },
    {
      brandLogo: "https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-1967.jpg?width=672&height=454&name=ibm-logo-1967.jpg",
      companyName: "IBM",
      datePosted: "2 days ago",
      post: "AI Research Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hour",
      location: "New York, USA"
    },
    {
      brandLogo: "https://www.pngplay.com/wp-content/uploads/13/Tesla-Logo-PNG-HD-Quality.png",
      companyName: "Tesla",
      datePosted: "6 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$80/hour",
      location: "Austin, USA"
    },
    {
      brandLogo: "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/nvidia-og-image-white-bg-1200x630.jpg",
      companyName: "NVIDIA",
      datePosted: "3 weeks ago",
      post: "GPU Programmer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$120/hour",
      location: "Santa Clara, USA"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOVjTWaheo4E99cgYZ6y14tpsgHlm0VN8Hw&s",
      companyName: "Oracle",
      datePosted: "8 days ago",
      post: "Database Administrator",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hour",
      location: "Mumbai, India"
    }
  ];

  return (
    <div className='parent'>
      {jobOpenings.map(function (elem, idx) {
        return <div key={idx}>
          <Card company={elem.companyName} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} brandLogo={elem.brandLogo} pay={elem.pay} tag2={elem.tag2} location={elem.location} />
        </div>
      })}
    </div>
  )
}

export default App