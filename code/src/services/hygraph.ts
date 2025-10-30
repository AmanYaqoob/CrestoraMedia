const HYGRAPH_ENDPOINT = "https://us-west-2.cdn.hygraph.com/content/cmhcejkzs00c407wbakzx7tjo/master";
const HYGRAPH_TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImdjbXMtbWFpbi1wcm9kdWN0aW9uIn0.eyJ2ZXJzaW9uIjozLCJpYXQiOjE3NjE4NTM0NjAsImF1ZCI6WyJodHRwczovL2FwaS11cy13ZXN0LTIuaHlncmFwaC5jb20vdjIvY21oY2Vqa3pzMDBjNDA3d2Jha3p4N3Rqby9tYXN0ZXIiLCJtYW5hZ2VtZW50LW5leHQuZ3JhcGhjbXMuY29tIl0sImlzcyI6Imh0dHBzOi8vbWFuYWdlbWVudC11cy13ZXN0LTIuaHlncmFwaC5jb20vIiwic3ViIjoiNmQyYWMwYmUtZGRkMC00Njk3LWE5ZjMtZTA4ZGUxODFjNzA2IiwianRpIjoiY21oZHUyNnh5MDQ5bTA3bG5ibWd0OGQ5MSJ9.o2oL52nrWh4uZcYMGRDdupYV1CGciph59KDPulxq-35SoOk8ynmiAoCXvKSNm1vwgI3rcxpVT9FUgJ5dMjQpxI92yu4yUonTr2QNhNHALf5wy6TZyIJra4vwr5BqwvBD4-tjMLfCkvIjSFc-Vr2e8PIPnNLuuUZxz36K-kMZgG6LcmX_4d0GcVzmL19t2lBIf_Pybxsolz7YIZEwe8L4EUq6igC9pYlC3yCgZaGn2N1LgtyzZ1m_oByPIjik4LMoMBvNevxcnWohgbdVtj0iFCisuw7VdCc5Zmb-nYcYz2O1dVVvnrltwVslYgQRrWCFV3ouEyemDC8OSDar2i1_okAKJEMJTLa8TL9mZb5cNTpHhwcSFdfwWnYxApfWXcueKK3wIyvDJnA9L7iJrbyWDZTGZFlKZFfl18-cRWMl8R0nAiARtHHdnurcoEAv6U0rmVZ9XNEeKvN1OtgjjKMu8KHoYFiWR5po3qfUboWcLbp5ce2doAuxSsuFvHHc-aP0szca90EvHs-twzJBW-GT9gx4ekIRMQaRezH7Eo92DYh1ewKN2g8bwBQaXo_XQiCyhj_9J_UTqAYAPr-2gXs6fWrrcD_BSQedoz0zSocFIMkpvLjRoamEmtAcUjrL8hBm4t3eacBquyszB1z_IznTXZn2M-OKymgeHM8lPhXu9ZE";

export interface CaseStudy {
  id: string;
  title: string;
  mainImage: {
    url: string;
  };
  shortDescription: string;
  slug: string;
  client: string;
  longDescription: {
    text: string;
  };
  duration?: string;
  projectLink?: string;
}

export const fetchCaseStudies = async (): Promise<CaseStudy[]> => {
  try {
    const response = await fetch(HYGRAPH_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${HYGRAPH_TOKEN}`,
      },
      body: JSON.stringify({
        query: `
          query {
            casestudies {
              id
              title
              mainImage {
                url
              }
              shortDescription
              slug
              client
              longDescription {
                text
              }
              duration
              projectLink
            }
          }
        `,
      }),
    });

    const data = await response.json();
    console.log('Hygraph response:', data);
    console.log('Response status:', response.status);
    
    if (data.errors) {
      console.error('GraphQL errors:', data.errors);
      console.error('Error details:', JSON.stringify(data.errors, null, 2));
      return [];
    }
    
    console.log('Case studies data:', data.data?.casestudies);
    return data.data?.casestudies || [];
  } catch (error) {
    console.error('Error fetching case studies:', error);
    return [];
  }
};

export const fetchCaseStudyBySlug = async (slug: string): Promise<CaseStudy | null> => {
  try {
    const response = await fetch(HYGRAPH_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${HYGRAPH_TOKEN}`,
      },
      body: JSON.stringify({
        query: `
          query GetCaseStudyBySlug($slug: String!) {
            casestudies(where: { slug: $slug }, first: 1) {
              id
              title
              mainImage {
                url
              }
              shortDescription
              slug
              client
              longDescription {
                text
              }
              duration
              projectLink
            }
          }
        `,
        variables: { slug },
      }),
    });

    const data = await response.json();
    console.log('Single case study response:', data);
    
    if (data.errors) {
      console.error('GraphQL errors:', data.errors);
      return null;
    }
    
    return data.data?.casestudies?.[0] || null;
  } catch (error) {
    console.error('Error fetching case study by slug:', error);
    return null;
  }
};