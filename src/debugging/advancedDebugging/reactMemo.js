const AdvisorList = React.memo(function AdvisorList({
    advisors,
    onFavorite,
  }: {
    advisors: Advisor[];
    onFavorite: (id: string) => void;
  }) {
    return (
      <div>
        {advisors.map((advisor) => (
          <AdvisorCard
            key={advisor.id}
            advisor={advisor}
            onFavorite={onFavorite}
          />
        ))}
      </div>
    );
  });

//   “If the props are the same as last render, skip rendering this component.”