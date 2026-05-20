function AdvisorsPage() {
    const [advisors, setAdvisors] = useState([]);
  
    useEffect(() => {
      fetchAdvisors().then((data) => {
        setAdvisors(data);
      });
    });
  
    return <AdvisorList advisors={advisors} />;
  }
  // Issue: Missing dependency array. This means the effect will run on every render.
  // Issue: Don't make this useEffect dependent on advisors. It will run on every render and create a render loop.