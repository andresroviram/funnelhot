export enum ErrorMessage {
    ECONNABORTED = "La solicitud ha excedido el tiempo de espera",
    ERR_NETWORK = "Error de red. Por favor, verifica tu conexión a internet.",
    ERR_BAD_REQUEST = "No hay datos disponibles",
    GENERAL_ERROR = "Ocurrió un error",
}

export enum ErrorCode {
    ERR_NETWORK = "ERR_NETWORK",
    ECONNABORTED = "ECONNABORTED",
    ERR_BAD_REQUEST = "ERR_BAD_REQUEST",
}
