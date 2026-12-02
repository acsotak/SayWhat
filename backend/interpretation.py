def evaluate_interpretations(interpretations, delivery_evidence):
    supported_delivery = []

    for characteristic, evidence in delivery_evidence.items():
        if evidence["delivery status"] == "supported":
            supported_delivery.append(characteristic)

    interpretation_results = []

    for interpretation in interpretations:
        matching_evidence = []

        for characteristic in supported_delivery:
            if characteristic in interpretation["supporting_delivery"]:
                matching_evidence.append(characteristic)

        interpretation_results.append({
            "id": interpretation["id"],
            "matching evidence": matching_evidence,
            "supported": bool(matching_evidence)
        })

    return interpretation_results

