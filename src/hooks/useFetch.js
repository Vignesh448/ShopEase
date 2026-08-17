import { useEffect, useState } from "react";

function useFetch(fetchFunction) {

  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    let isMounted = true;

    const fetchData = async () => {

      try {

        setLoading(true);

        setError("");

        const result = await fetchFunction();

        if (isMounted) {

          setData(result);

        }

      } catch (error) {

        if (isMounted) {

          setError(error.message);

        }

      } finally {

        if (isMounted) {

          setLoading(false);

        }

      }

    };

    fetchData();

    return () => {

      isMounted = false;

    };

  }, [fetchFunction]);

  return {

    data,

    loading,

    error,

  };

}

export default useFetch;
 