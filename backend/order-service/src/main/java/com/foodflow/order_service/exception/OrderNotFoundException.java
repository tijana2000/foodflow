package com.foodflow.order_service.exception;

public class OrderNotFoundException extends NotFoundException {
    public OrderNotFoundException(Long id){
        super("Order not found with id: " + id);
    }
}
