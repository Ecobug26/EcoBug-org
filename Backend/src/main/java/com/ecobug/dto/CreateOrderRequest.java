package com.ecobug.dto;

/** Client-supplied receipt and plan selector. The backend controls the payable amount and duration. */
public class CreateOrderRequest {

    private String receipt;
    private String planCode;

    public String getReceipt() {
        return receipt;
    }

    public void setReceipt(String receipt) {
        this.receipt = receipt;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }
}