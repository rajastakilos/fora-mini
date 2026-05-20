function AdvisorDetailPage({ advisorId }) {
    const [advisor, setAdvisor] = useState(null);
  
    useEffect(() => {
      fetchAdvisorById(advisorId).then((data) => {
        setAdvisor(data);
      });
    }, []);
  
    return <AdvisorProfile advisor={advisor} />;
  }
  // Assume we navigate from /advisoor/1 to /advisor/2
Fix:
useEffect(() => {
    fetchAdvisorById(advisorId).then((data) => {
      setAdvisor(data);
    });
  }, [advisorId]);