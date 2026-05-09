# Os-project
Round Robin vs SRTF Comparison Project


Course name: Operating System 

Team Number: 53

Team Members
Name	ID
نورهان شعبان محمد عبدالله محمد	20241077
هدير أنور رشاد حسانين محمد	20241100
هدى ناصر عدلي عبد الرحمن	20241099
نور حسين سعيد حسين	20241065
محمد صالح حسان	20240836
نورين عادل السيد عبد الهادي	20241085
هبه محمود عنتر محمود	20241097







INTRODUCTION:
This project compares two CPU scheduling algorithms:-
Round Robin (RR) and Shortest Remaining Time First (SRTF).
The project aims to analyze performance differences between both algorithms using different test cases and performance metrics such as Waiting Time, Turnaround Time, and Response Time.

Language Used:
•	HTML 
•	CSS 
•	JavaScript

System Features:
-	Process input form
-	Input validation
-	Gantt chart visualization
-	Metrics calculation
-Test cases buttons (Normal, Behavior-revealing, invalid input)

Test Cases:
1-Normal test case:
  The output of this test case illustrate that both algorithms executed successfully and produced correct scheduling metrics.
2-Behavior- revealing:
  This test case demonstrates the fairness difference between Round Robin and SRTF.
SRTF prioritizes short processes, causing the long process to wait longer.
Round Robin distributes CPU time more fairly among all processes.
3-Invalid Input test:
 We tested entering invalid Input as:
-	Burst time <=0
-	Process num<=0
-	Quantum time <=0
-	Arrival time <=0
-	Empty field
-	Duplicate process IDs
The system correctly rejected invalid inputs and displayed appropriate validation messages to the user.
  Comparison Between Round Robin & SRTF:
Feature	Round Robin (RR)	Shortest Remaining Time First (SRTF)
Scheduling Type	Preemptive	Preemptive
Main Idea 	Each process gets a fixed time quantum in cyclic order	The process with the shortest remaining burst time executes first
Fairness	High fairness because all processes get CPU time	Low fairness because short processes are prioritized
Starvation Possibility	Very low	Possible for long processes
Response Time	Usually better for interactive systems	Good for short processes
Average Waiting Time	Higher in many cases	Lower in many cases
Average Turnaround Time	Higher compared to SRTF	Lower compared to RR
Context Switching	Higher because of Quantum switching	Low
CPU Efficiency 	Moderate	Short jobs finish faster
Dependence on Quantum 	Depends heavily on selected quantum	No quantum required


Effect of Time Quantum:
The selected quantum significantly affects Round Robin performance. A small quantum improves responsiveness but increases context switching. A large quantum reduces context switching and makes Round Robin behave similarly to FCFS scheduling.
Conclusion:
Round Robin distributes CPU time fairly among all processes. Each process receives execution time equally, making the algorithm suitable for interactive and multitasking systems. However, the algorithm may produce higher waiting time and turnaround time due to frequent context switching, especially when the quantum is very small.
SRTF improves efficiency by always selecting the process with the shortest remaining burst time. This behavior minimizes average waiting time and turnaround time in many workloads. However, long processes may suffer from starvation if short processes continue arriving.


