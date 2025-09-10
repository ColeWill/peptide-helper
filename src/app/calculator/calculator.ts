import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { CurrencyPipe, DatePipe } from '@angular/common';

interface RawFormValues {
  cost: number | null;
  cost_per_1_mg: number | null;
  cost_per_month: number | null;
  cost_per_week: number | null;
  desired_dose_per_week: number | null;
  extra_costs_from_vendor: number | null;
  mg_per_vial: number | null;
  name: string | null;
  number_vials: number | null;
  total_cost: number | null;
  total_mg: number | null;
  total_months_supplied: number | null;
  total_weeks_supplied: number | null;
}

@Component({
  selector: 'app-calculator',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatListModule,
    CurrencyPipe,
    DatePipe,
  ],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
})
export class Calculator implements OnInit {
  rawFormValues: RawFormValues | null = null;
  constructor() {
    this.calculateCostFields();
    this.saveRawFormValues();
  }

  ngOnInit(): void {
    this.peptideCostDoseForm.valueChanges.subscribe(() => {
      this.calculateCostFields();
      this.saveRawFormValues();
    });
  }

  private saveRawFormValues(): void {
    if (this.peptideCostDoseForm.getRawValue()) {
      this.rawFormValues = this.peptideCostDoseForm.getRawValue();
    }
  }
  peptideCostDoseForm = new FormGroup({
    // section 1 - inputs
    name: new FormControl<string | null>(''),
    mg_per_vial: new FormControl<number | null>(10, [Validators.required]),
    number_vials: new FormControl<number | null>(10, [Validators.required]),
    cost: new FormControl<number | null>(100, [Validators.required]),
    desired_dose_per_week: new FormControl<number | null>(10, [
      Validators.required,
    ]),
    extra_costs_from_vendor: new FormControl<number | null>(0, [
      Validators.required,
    ]),
    // calculated values

    // section 2
    total_cost: new FormControl<number | null>({ value: null, disabled: true }),
    cost_per_month: new FormControl<number | null>({
      value: null,
      disabled: true,
    }),
    total_weeks_supplied: new FormControl<number | null>({
      value: null,
      disabled: true,
    }),
    total_months_supplied: new FormControl<number | null>({
      value: null,
      disabled: true,
    }),
    total_mg: new FormControl<number | null>({ value: null, disabled: true }),
    cost_per_week: new FormControl<number | null>({
      value: null,
      disabled: true,
    }),
    cost_per_1_mg: new FormControl<number | null>({
      value: null,
      disabled: true,
    }),
  });

  public readonly Section1Labels: {
    name_of_peptide: string;
    mg_per_vial: string;
    number_vials: string;
    cost: string;
    desired_dose_per_week: string;
    extra_costs_from_vendor: string;
    total_cost: string;
  } = {
    name_of_peptide: 'Name Of Peptide',
    mg_per_vial: 'Mg per Vial',
    number_vials: 'Number Vials',
    cost: 'Cost $',
    desired_dose_per_week: 'Desired Dose per Week (MG)?',
    extra_costs_from_vendor: 'Extra costs from vendor',
    total_cost: 'Total Cost $',
  };

  public readonly Section2Labels: {
    cost_per_month: string;
    total_weeks_supplied: string;
    total_months_supplied: string;
    total_mg: string;
    cost_per_1_mg: string;
    cost_per_week: string;
    date_of_resupply: string;
  } = {
    cost_per_month: 'Cost Per Month $',
    total_weeks_supplied: 'Total number of weeks',
    total_months_supplied: 'Total Months supplied',
    total_mg: 'Total MG',
    cost_per_week: 'Cost Per Week $',
    cost_per_1_mg: 'Cost per 1 mg $',
    date_of_resupply: 'Date to reorder',
  };

  peptideReconstitutionForm = new FormGroup({
    MG_Peptides_in_Vial: new FormControl(''),
    Desired_amount_of_BAC_water: new FormControl(''),
    Dose_in_100_ticks: new FormControl(''),
    Dose_in_50_ticks: new FormControl(''),
    Dose_in_25_ticks: new FormControl(''),
    Dose_in_10_ticks: new FormControl(''),
  });

  get calculateFutureDate() {
    const todaysDate = new Date();
    const futureDate = new Date();
    const totalMonthsSupplied = this.rawFormValues?.total_months_supplied || 0;

    futureDate.setMonth(todaysDate.getMonth() + totalMonthsSupplied);

    return futureDate;
  }

  private calculateCostFields() {
    const formValues = this.peptideCostDoseForm.getRawValue();
    const mgPerVial = Number(formValues.mg_per_vial) || 0;
    const numberVials = Number(formValues.number_vials) || 0;
    const cost = Number(formValues.cost) || 0;
    const extraCosts = Number(formValues.extra_costs_from_vendor) || 0;
    const desiredDosePerWeek = Number(formValues.desired_dose_per_week) || 0;

    // calculations
    const totalCost = cost + extraCosts;
    const totalMilligrams = numberVials * mgPerVial;
    const totalWeeksSupplied = totalMilligrams / desiredDosePerWeek;
    const totalMonthsSupplied = totalWeeksSupplied / 4;
    const costPerMonth = totalCost / totalMonthsSupplied;
    const costPerWeek = totalCost / totalWeeksSupplied;
    const costPerMg = totalMilligrams / totalCost;

    this.peptideCostDoseForm.patchValue(
      {
        total_weeks_supplied: Number(totalWeeksSupplied.toFixed(2)),
        total_months_supplied: Number(totalMonthsSupplied.toFixed(2)),
        total_mg: Number(totalMilligrams.toFixed(2)),
        total_cost: Number(totalCost.toFixed(2)),
        cost_per_month: Number(costPerMonth.toFixed(2)),
        cost_per_week: Number(costPerWeek.toFixed(2)),
        cost_per_1_mg: Number(costPerMg.toFixed(2)),
      },
      { emitEvent: false },
    );
  }
}
