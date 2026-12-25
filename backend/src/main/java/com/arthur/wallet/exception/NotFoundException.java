package com.arthur.wallet.exception;

public class NotFoundException extends RuntimeException {
    public NotFoundException(String resource, Long id) {
        super(resource + " con id " + id + " no existe");
    }
}
