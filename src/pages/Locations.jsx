import { locations } from "../data/locations";
import LocationCard from "../components/Locationcard";
import MapView from "../components/MapView";
import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  gap: 1.75rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  margin-bottom: 2.5rem;
`;

const SectionTitle = styled.h2`
  color: #f0f6fc;
  font-weight: 500;
  margin-bottom: 1.5rem;
`;

export default function Locations() {
  return (
    <>
      <SectionTitle>Tour Stops</SectionTitle>
      <Grid>
        {locations.map(loc => (
          <LocationCard key={loc.id} location={loc} />
        ))}
      </Grid>

      <SectionTitle>Map Overview</SectionTitle>
      <MapView locations={locations} />
    </>
  );
}
