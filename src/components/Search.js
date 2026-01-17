const Search = () => {
    return (
        <header>
            <div className="header__content">
                <h2 className="header__title">Your vision. Your future. Your home.</h2>
            </div>
            <input
                type="text"
                className="header__search"
                placeholder="Enter an address, neighborhood, city, or ZIP code"
            />
        </header>
    );
}

export default Search;