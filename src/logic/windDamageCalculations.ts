export interface WindDamageInput {
    damageType: 'roof' | 'siding' | 'windows' | 'multiple';
    severity: 'minor' | 'moderate' | 'major' | 'severe';
    homeSize: 'small' | 'medium' | 'large';
    insurance: 'no' | 'yes';
    region: 'low' | 'average' | 'high';
}

export interface WindDamageResult {
    repairCostLow: number;
    repairCostHigh: number;
    outOfPocket: number;
    insuranceCoverage: number;
    timelineWeeks: string;
    avgClaimAmount: number;
}

export const defaultValues: WindDamageInput = {
    damageType: 'roof',
    severity: 'moderate',
    homeSize: 'medium',
    insurance: 'yes',
    region: 'average'
};

export function calculateWindDamage(input: WindDamageInput): WindDamageResult {
    const typeCosts: Record<string, Record<string, number>> = {
        roof: { minor: 1200, moderate: 6000, major: 12000, severe: 22000 },
        siding: { minor: 800, moderate: 4000, major: 9000, severe: 18000 },
        windows: { minor: 500, moderate: 2500, major: 6000, severe: 12000 },
        multiple: { minor: 2000, moderate: 10000, major: 22000, severe: 40000 }
    };
    const sizeMultiplier: Record<string, number> = { small: 0.75, medium: 1.0, large: 1.45 };
    const regionMultiplier: Record<string, number> = { low: 0.85, average: 1.0, high: 1.30 };
    const timelines: Record<string, string> = { minor: '1-2', moderate: '2-4', major: '4-6', severe: '6-12' };

    const baseCost = typeCosts[input.damageType][input.severity];
    const totalCost = baseCost * sizeMultiplier[input.homeSize] * regionMultiplier[input.region];

    const repairCostLow = Math.round(totalCost * 0.85);
    const repairCostHigh = Math.round(totalCost * 1.15);

    const deductible = input.severity === 'minor' ? 1000 : input.severity === 'moderate' ? 1500 : 2000;
    const coveragePercent = input.insurance === 'yes' ? 0.80 : 0;
    const insuranceCoverage = Math.round(Math.max(0, totalCost * coveragePercent - deductible));
    const outOfPocket = Math.round(totalCost - insuranceCoverage);

    const avgClaimAmount = 11000;
    const timelineWeeks = timelines[input.severity];

    return {
        repairCostLow,
        repairCostHigh,
        outOfPocket,
        insuranceCoverage,
        timelineWeeks,
        avgClaimAmount
    };
}
