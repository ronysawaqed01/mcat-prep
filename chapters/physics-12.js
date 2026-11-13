window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["physics-12"]={
"P": {
"P1": "A clinic records the number of days patients wait for a specialist appointment: 2, 3, 3, 4, 5, 6, 28. Separately, a new screening test is evaluated in 1,000 people: 100 have the disease; the test is positive in 90 of them and in 45 of the 900 people without the disease."
},
"Q": [
{
"t": "Central tendency",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Passage: what are the mean, median and mode of the waiting times?",
"c": [
"Mean ≈7.3, median 3, mode 4",
"Mean 5, median 4, mode 28",
"Mean ≈7.3, median 4, mode 3",
"Mean 4, median ≈7.3, mode 3"
],
"a": 2,
"w": [
"The median is the 4th of 7 ordered values (4); the mode is 3.",
"28 occurs once; 3 occurs twice.",
"Why it's correct: Sum = 51 → mean = 51/7 ≈ 7.3. Median = the middle (4th) value of the ordered list = 4. Mode = the most frequent value = 3. The outlier (28) pulls the mean up, so the median better represents a typical wait.",
"The mean and median are swapped."
],
"h": [
"Order the data first.",
"The median is resistant to outliers."
],
"p": "P1"
},
{
"t": "Outliers",
"s": "Review sheet",
"q": "Passage: which measure of central tendency is LEAST affected by the 28-day value?",
"c": [
"The range",
"The median",
"The standard deviation",
"The mean"
],
"a": 1,
"w": [
"The range is a measure of spread, and it is highly sensitive to outliers.",
"Why it's correct: The median depends only on the middle position, not extreme values. The mean is pulled toward outliers. With skewed data, report the median and IQR.",
"SD measures spread, and it is inflated by outliers.",
"The mean includes every value's magnitude, so 28 pulls it up."
],
"h": [
"Position, not magnitude.",
"Robust statistic."
],
"p": "P1"
},
{
"t": "Skew",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Passage: the waiting-time distribution is:",
"c": [
"Left (negatively) skewed; mean < median",
"Bimodal; two peaks of equal height",
"Symmetric; mean = median",
"Right (positively) skewed; mean > median"
],
"a": 3,
"w": [
"The tail points to high values, i.e., to the right.",
"There's a single cluster plus one outlier.",
"The mean (≈7) exceeds the median (4).",
"Why it's correct: The long tail toward high values (28) makes it right-skewed. Skew direction = the direction of the TAIL. In right skew, mean > median > mode. In left skew, mean < median < mode."
],
"h": [
"Where's the tail?",
"Mean is pulled toward the tail."
],
"p": "P1"
},
{
"t": "Spread",
"s": "Review sheet",
"q": "Which measure of spread is defined as Q3 − Q1 and is used to identify outliers?",
"c": [
"Interquartile range",
"Standard deviation",
"Range",
"Variance"
],
"a": 0,
"w": [
"Why it's correct: IQR = Q3 − Q1 covers the middle 50% of the data. Outliers are often defined as values below Q1 − 1.5·IQR or above Q3 + 1.5·IQR (or more than about 3 SD from the mean, per the review sheet). Box plots display the median, IQR and outliers.",
"SD measures typical distance from the mean.",
"Range = max − min.",
"Variance = SD²."
],
"h": [
"Middle 50%.",
"Box plot box."
]
},
{
"t": "Normal distribution",
"s": "Review sheet + Kaplan + Anki deck",
"q": "In a normal distribution, approximately what percentage of values fall within ±2 standard deviations of the mean?",
"c": [
"50%",
"68%",
"99.7%",
"95%"
],
"a": 3,
"w": [
"Half the data lie on each side of the mean.",
"That's ±1 SD.",
"That's ±3 SD.",
"Why it's correct: The 68–95–99.7 rule: ±1 SD ≈ 68%, ±2 SD ≈ 95%, ±3 SD ≈ 99.7%. In a normal distribution, mean = median = mode. The standard normal distribution has μ = 0 and σ = 1."
],
"h": [
"68–95–99.7.",
"Two SDs."
]
},
{
"t": "Normal distribution",
"s": "Kaplan + Anki deck",
"q": "IQ scores are normally distributed with mean 100 and SD 15. About what percentage of people score above 130?",
"c": [
"≈0.15%",
"≈2.5%",
"≈5%",
"≈16%"
],
"a": 1,
"w": [
"That's above +3 SD (145).",
"Why it's correct: 130 is +2 SD. 95% lie within ±2 SD, leaving 5% in BOTH tails, so ≈2.5% are above 130 (and 2.5% below 70).",
"5% is the total in both tails; only the upper tail is asked for.",
"That's above +1 SD (115)."
],
"h": [
"(130 − 100)/15 = ?",
"Split the 5% between two tails."
]
},
{
"t": "Hypothesis testing",
"s": "Review sheet + Kaplan + Anki deck",
"q": "A study reports p = 0.03 with α = 0.05. What is the correct conclusion?",
"c": [
"Accept the null hypothesis as proven",
"Fail to reject the null hypothesis",
"Reject the null hypothesis",
"There's a 97% chance the alternative is true"
],
"a": 2,
"w": [
"We never 'prove' H₀; we reject it or fail to reject it.",
"That applies when p ≥ α.",
"Why it's correct: p < α → reject H₀: the result is statistically significant. p = 0.03 means that if H₀ were true, results at least this extreme would occur 3% of the time. It is NOT the probability that H₀ is true.",
"A p-value isn't the probability that a hypothesis is true."
],
"h": [
"Compare p with α.",
"p < α → ?"
]
},
{
"t": "Errors",
"s": "Review sheet + Kaplan + Anki deck",
"q": "A study concludes that a drug works when in reality it does not. What kind of error is this?",
"c": [
"Type I error (false positive)",
"Type II error (false negative)",
"A power error",
"A confidence interval error"
],
"a": 0,
"w": [
"Why it's correct: Type I (α): rejecting a TRUE null hypothesis, i.e., a false positive. Type II (β): failing to reject a FALSE null, i.e., a false negative. Power = 1 − β, the probability of detecting a real effect.",
"That would be missing a REAL effect.",
"Power is a probability, not a type of error.",
"That isn't a standard error type in hypothesis testing."
],
"h": [
"H₀ true but rejected.",
"False alarm."
]
},
{
"t": "Power",
"s": "Kaplan + Anki deck",
"q": "Which change increases a study's statistical power?",
"c": [
"Studying a smaller effect",
"Increasing the sample size",
"Increasing the variability of measurements",
"Decreasing α from 0.05 to 0.01"
],
"a": 1,
"w": [
"Smaller effects are harder to detect.",
"Why it's correct: Power (1 − β) increases with a larger sample size, a larger effect size, less variability, and a higher α. Larger samples reduce the standard error, making real differences easier to detect.",
"More noise hides effects.",
"A stricter α makes it HARDER to reject H₀, which lowers power."
],
"h": [
"Power = 1 − β.",
"More data → ?"
]
},
{
"t": "Confidence intervals",
"s": "Review sheet + Kaplan + Anki deck",
"q": "A 95% confidence interval for a mean difference between two groups is −1.2 to 4.8 mmHg. What can you conclude?",
"c": [
"The groups definitely have identical means",
"There is a 95% chance the true difference is exactly 1.8",
"The difference is significant because the interval is wide",
"The difference is not statistically significant at α = 0.05"
],
"a": 3,
"w": [
"Including zero doesn't prove the means are equal.",
"A CI gives a range, not a point probability.",
"Width reflects precision, not significance.",
"Why it's correct: If the CI for a DIFFERENCE includes 0, the null value is plausible, so the result is not significant at the matching α (p > 0.05). For ratios (odds ratio, relative risk), check whether the CI includes 1."
],
"h": [
"Does it include 0?",
"Null value for a difference."
]
},
{
"t": "Confidence intervals",
"s": "Review sheet",
"q": "Moving from a 95% to a 99% confidence interval (same data) makes the interval:",
"c": [
"Unchanged",
"Shifted to a new center",
"Wider",
"Narrower"
],
"a": 2,
"w": [
"The critical value changes, so the width changes.",
"The center (the sample mean) stays the same.",
"Why it's correct: Higher confidence requires a wider net (z ≈ 1.96 → 2.58). A larger sample size makes intervals NARROWER (more precise).",
"More confidence needs more range."
],
"h": [
"More confident → ?",
"z-value rises."
]
},
{
"t": "Sensitivity",
"s": "Kaplan + Anki deck",
"q": "Passage: what is the sensitivity of the screening test?",
"c": [
"90%",
"9%",
"≈67%",
"95%"
],
"a": 0,
"w": [
"Why it's correct: Sensitivity = TP/(TP + FN) = 90/100 = 90%: the proportion of diseased people who test positive. Highly sensitive tests are good for ruling OUT disease when negative (SnNout).",
"This divides 90 by the total population.",
"That's the PPV (90/135).",
"That's the specificity (855/900)."
],
"h": [
"Among the diseased.",
"TP/(TP + FN)."
],
"p": "P1"
},
{
"t": "Specificity",
"s": "Kaplan + Anki deck",
"q": "Passage: what is the specificity of the screening test?",
"c": [
"95%",
"5%",
"90%",
"≈99%"
],
"a": 0,
"w": [
"Why it's correct: Specificity = TN/(TN + FP). Of 900 healthy people, 45 test positive (FP), so TN = 855 → 855/900 = 95%. Highly specific tests are good for ruling IN disease when positive (SpPin).",
"That's the false-positive rate (1 − specificity).",
"That's the sensitivity.",
"That's roughly the NPV (855/865)."
],
"h": [
"Among the healthy.",
"TN/(TN + FP)."
],
"p": "P1"
},
{
"t": "Predictive value",
"s": "Kaplan + Anki deck",
"q": "Passage: if a person tests positive, what is the probability that they actually have the disease (PPV)?",
"c": [
"95%",
"≈67%",
"90%",
"≈10%"
],
"a": 1,
"w": [
"That's specificity.",
"Why it's correct: PPV = TP/(TP + FP) = 90/(90 + 45) = 90/135 ≈ 67%. Even with good sensitivity and specificity, PPV falls when prevalence is low (here 10%), because false positives from the large healthy group add up.",
"That's sensitivity, which is conditioned on disease, not on the test result.",
"That's the prevalence (100/1,000)."
],
"h": [
"Among the positives.",
"TP/(TP + FP)."
],
"p": "P1"
},
{
"t": "Probability",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Two independent events have P(A) = 0.3 and P(B) = 0.5. What is the probability that both occur?",
"c": [
"0.65",
"0.2",
"0.8",
"0.15"
],
"a": 3,
"w": [
"That's P(A or B).",
"That's P(B) − P(A).",
"That's P(A) + P(B), which is used for 'or' with mutually exclusive events.",
"Why it's correct: For independent events, P(A and B) = P(A) × P(B) = 0.15. P(A or B) = P(A) + P(B) − P(A and B) = 0.65. Mutually exclusive events can't both occur, so P(A and B) = 0."
],
"h": [
"Independent → multiply.",
"'And' = both."
]
},
{
"t": "Probability",
"s": "Review sheet",
"q": "Two events are mutually exclusive. Which statement is true?",
"c": [
"Their probabilities must sum to 1",
"Their probabilities are always equal",
"They cannot occur at the same time",
"They must be independent"
],
"a": 2,
"w": [
"That's only true if they're also exhaustive.",
"No such requirement exists.",
"Why it's correct: Mutually exclusive: P(A and B) = 0 (e.g., a coin landing heads AND tails). Independent: one event's outcome doesn't change the other's probability. Mutually exclusive events with nonzero probabilities are NOT independent.",
"If one occurs the other can't, so they're dependent."
],
"h": [
"Can both happen?",
"P(A and B) = 0."
]
},
{
"t": "Graphs",
"s": "Review sheet",
"q": "Which graph type is most appropriate for comparing the distribution of a continuous variable such as cholesterol levels?",
"c": [
"Pie chart",
"Bar chart of categories",
"Histogram or box plot",
"Single line through the mean"
],
"a": 2,
"w": [
"Pie charts show categorical proportions.",
"Bar charts compare categories, not continuous distributions.",
"Why it's correct: Histograms and box plots show numerical (continuous) distributions. Pie and bar charts compare categorical data. Scatterplots show relationships between two numerical variables.",
"That hides the distribution's shape."
],
"h": [
"Numerical vs categorical.",
"Distribution shape."
]
},
{
"t": "Correlation",
"s": "Kaplan + Anki deck",
"q": "A study finds a correlation coefficient r = −0.85 between hours of exercise and resting heart rate. What does this indicate?",
"c": [
"A strong positive association",
"That exercise causes a lower heart rate",
"A weak negative association",
"A strong negative association"
],
"a": 3,
"w": [
"The negative sign means an inverse relationship.",
"Correlation alone can't prove causation.",
"|r| = 0.85 is strong.",
"Why it's correct: r ranges from −1 to +1. The sign gives direction (negative: as one rises, the other falls), and |r| near 1 means strong. Correlation does NOT establish causation (confounders, reverse causation)."
],
"h": [
"Sign = direction.",
"|r| = strength."
]
},
{
"t": "Slope",
"s": "Review sheet",
"q": "On a graph of distance (m) vs time (s), the line passes through (2, 10) and (6, 30). What is the slope and what does it represent?",
"c": [
"5 m/s; velocity",
"20 m; displacement",
"5 m/s; acceleration",
"0.2 s/m; velocity"
],
"a": 0,
"w": [
"Why it's correct: Slope = rise/run = (30 − 10)/(6 − 2) = 20/4 = 5 m/s. The units of a slope are y-units per x-unit, so here it is a velocity. Reading slope units is a fast way to interpret any graph.",
"That's just the change in y, not the slope.",
"Acceleration is the slope of a velocity–time graph.",
"This inverts rise/run."
],
"h": [
"Rise over run.",
"Units of y/x."
]
},
{
"t": "Bimodal",
"s": "Review sheet",
"q": "A histogram of patients' ages at diagnosis shows two separate peaks, one at 20 and one at 60 years. This distribution is:",
"c": [
"Right-skewed",
"Bimodal",
"Uniform",
"Normally distributed"
],
"a": 1,
"w": [
"Skew describes a single peak with one long tail.",
"Why it's correct: Two distinct peaks make the distribution bimodal, which often suggests two subpopulations (e.g., Hodgkin lymphoma's bimodal age distribution). The mean may fall between the peaks, where few cases actually occur.",
"Uniform distributions are flat, with no peaks.",
"Normal distributions have a single peak."
],
"h": [
"Count the peaks.",
"Two subpopulations?"
]
},
{
"t": "Standard deviation",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Two data sets have the same mean, but set A has a much larger standard deviation. Which is true?",
"c": [
"Set A has more outliers by definition",
"Set A's values are more spread out",
"Set A has a smaller range",
"Set A's mean is more accurate"
],
"a": 1,
"w": [
"A larger SD can come from overall spread, not necessarily outliers.",
"Why it's correct: SD measures typical distance from the mean (variance = SD²). A larger SD → a wider spread → a flatter, broader distribution. It says nothing about the center.",
"Greater spread usually means a LARGER range.",
"Both means are equal; SD measures spread, not accuracy."
],
"h": [
"SD = spread.",
"Same center."
]
},
{
"t": "Probability",
"s": "Kaplan + Anki deck",
"q": "A fair coin is flipped 3 times. What is the probability of getting at least one head?",
"c": [
"7/8",
"3/8",
"1/8",
"1/2"
],
"a": 0,
"w": [
"Why it's correct: P(no heads) = (½)³ = 1/8, so P(at least one) = 1 − 1/8 = 7/8. 'At least one' problems are easiest through the complement.",
"That's the probability of exactly one head.",
"That's the probability of NO heads (all tails).",
"Each flip alone is ½, but three chances make 'at least one' likely."
],
"h": [
"Use the complement.",
"1 − P(none)."
]
}
]
};
