export default function NavBar() {
    return (
        <>
            <div>
                <nav class="navbar navbar-light bg-light">
                    <div class="container-fluid">
                        <form class="d-flex">
                            <input class="form-control me-2"
                             type="search" placeholder="Buscar por nombre interno"
                              aria-label="Buscar" />
                            <button class="btn btn-outline-success"
                             type="button">
                                Buscar
                            </button>
                        </form>
                    </div>
                </nav>
            </div>
        </>
    )
}