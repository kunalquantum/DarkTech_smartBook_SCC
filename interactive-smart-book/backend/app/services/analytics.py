from app.models.user_performance import UserPerformance
from app.models.question import Question

class AnalyticsService:
    @staticmethod
    def calculate_probability_score(pyq_freq: int, marks_weight: int, recurrence_rate: float) -> float:
        """
        Calculate Chapter Probability Score based on:
        Score = (PYQ_Freq * 0.4) + (Marks_Weight * 0.3) + (Recurrence_Rate * 0.3)
        """
        score = (pyq_freq * 0.4) + (marks_weight * 0.3) + (recurrence_rate * 0.3)
        return min(max(score, 0), 100) # Normalize 0-100? Or just return raw score.

    @staticmethod
    def calculate_student_performance(accuracy: float, speed_factor: float, interaction_depth: float) -> float:
        """
        Calculate Student Performance Score based on:
        Score = (Accuracy% * 0.5) + (Speed_Factor * 0.3) + (Interaction_Depth * 0.2)
        """
        score = (accuracy * 0.5) + (speed_factor * 0.3) + (interaction_depth * 0.2)
        return score

    @staticmethod
    def predict_marks(current_avg: float, improvement_rate: float, error_margin: float = 0.05) -> float:
        """
        Predictive Marks:
        Predicted = Current_Avg * (1 + Improvement_Rate) - Error_Margin
        """
        predicted = current_avg * (1 + improvement_rate) - (current_avg * error_margin)
        return predicted

analytics_service = AnalyticsService()
