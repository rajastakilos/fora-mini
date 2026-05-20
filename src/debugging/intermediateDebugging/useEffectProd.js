function AdvisorsPage() {
    const [advisors, setAdvisors] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
  
    useEffect(() => {
      setIsLoading(true);
      setError(null);
  
      fetchAdvisors()
        .then((data) => {
          setAdvisors(data);
        })
        .catch((err) => {
          setError(err);
        })
        .finally(() => {
          setIsLoading(false);
        });
    }, []);
  
    if (isLoading) return <p>Loading advisors...</p>;
    if (error) return <p>Could not load advisors.</p>;
    if (advisors.length === 0) return <p>No advisors found.</p>;
  
    return <AdvisorList advisors={advisors} />;
  }