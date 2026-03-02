import DealCard from './DealCard';

function DealList({ deals }) {

  return (
    <div className="deal-list-container">
      {deals.map((deal, index) => (
        <DealCard key={`${deal.site || deal.platform}-${deal.price}-${index}`} deal={deal} rank={index} />
      ))}
    </div>
  );
}

export default DealList;