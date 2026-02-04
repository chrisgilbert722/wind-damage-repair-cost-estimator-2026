import { WindDamageInput } from '../logic/windDamageCalculations';
interface Props { inputs: WindDamageInput; onInputChange: (inputs: Partial<WindDamageInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Damage Information</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="damageType">Damage Type</label>
                    <select id="damageType" value={inputs.damageType} onChange={e => onInputChange({ damageType: e.target.value as WindDamageInput['damageType'] })}>
                        <option value="roof">Roof Damage</option><option value="siding">Siding Damage</option><option value="windows">Window Damage</option><option value="multiple">Multiple Areas</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="severity">Damage Severity</label>
                    <select id="severity" value={inputs.severity} onChange={e => onInputChange({ severity: e.target.value as WindDamageInput['severity'] })}>
                        <option value="minor">Minor (cosmetic)</option><option value="moderate">Moderate (partial repair)</option><option value="major">Major (significant repair)</option><option value="severe">Severe (full replacement)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="homeSize">Home Size</label>
                    <select id="homeSize" value={inputs.homeSize} onChange={e => onInputChange({ homeSize: e.target.value as WindDamageInput['homeSize'] })}>
                        <option value="small">Small (under 1,500 sq ft)</option><option value="medium">Medium (1,500-2,500 sq ft)</option><option value="large">Large (2,500+ sq ft)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="insurance">Insurance Coverage</label>
                    <select id="insurance" value={inputs.insurance} onChange={e => onInputChange({ insurance: e.target.value as WindDamageInput['insurance'] })}>
                        <option value="no">No Coverage</option><option value="yes">Yes (homeowners policy)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="region">Region</label>
                    <select id="region" value={inputs.region} onChange={e => onInputChange({ region: e.target.value as WindDamageInput['region'] })}>
                        <option value="low">Low cost area</option><option value="average">Average cost area</option><option value="high">High cost area</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
