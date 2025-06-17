

export function Host({alojamiento}){
    return(      
            <div className="host mb-4 d-flex align-items-center">
              <img
                src={alojamiento.anfitrion.avatar}
                alt="host"
                className="host-avatar"
              />
              <div className="host-info ml-3">
                <div className="host-name">{alojamiento.anfitrion.name}</div>
                <div className="host-since text-muted">
                  Miembro desde {alojamiento.anfitrion.memberSince}
                </div>
              </div>
            </div>)
}