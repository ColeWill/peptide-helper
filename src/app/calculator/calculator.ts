import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-calculator',
  imports: [ReactiveFormsModule, MatInputModule, MatFormFieldModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
})
export class Calculator {
  peptideCostDoseForm = new FormGroup({
    // section 1
    name: new FormControl(''),
    mg_per_vial: new FormControl(''),
    number_vials: new FormControl(''),
    cost: new FormControl(''),
    desired_dose_per_week: new FormControl(''),
    extra_costs_from_vendor: new FormControl(''),
    total_cost: new FormControl(''),

    // section 2
    cost_per_month: new FormControl(''),
    total_weeks_supplied: new FormControl(''),
    total_months_supplied: new FormControl(''),
    total_mg: new FormControl(''),
    cost_per_week: new FormControl(''),
    cost_per_1_mg: new FormControl(''),
  });

  public readonly Section1Labels = {
    name_of_peptide: 'Name Of Peptide',
    mg_per_vial: 'Mg per Vial',
    number_vials: 'Number Vials',
    cost: 'Cost',
    desired_dose_per_week: 'Desired Dose per Week?',
    extra_costs_from_vendor: 'Extra costs from vendor',
    total_cost: 'Total Cost',
  };

  public readonly Section2Labels = {
    cost_per_month: 'Cost Per Month',
    total_weeks_supplied: 'Total number of weeks',
    total_months_supplied: 'Total Months supplied',
    total_mg: 'Total MG',
    cost_per_week: 'Cost Per Week',
    cost_per_1_mg: 'Cost per 1 mg',
  };

  peptideReconstitutionForm = new FormGroup({
    MG_Peptides_in_Vial: new FormControl(''),
    Desired_amount_of_BAC_water: new FormControl(''),
    Dose_in_100_ticks: new FormControl(''),
    Dose_in_50_ticks: new FormControl(''),
    Dose_in_25_ticks: new FormControl(''),
    Dose_in_10_ticks: new FormControl(''),
  });
}
