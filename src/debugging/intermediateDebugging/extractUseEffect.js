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
  // I would extract this into a custom hook when the fetching logic is reused or when it makes the component too noisy. 
  // The hook would own the data, loading state, error state, and effect. It would return advisors, isLoading, and error.